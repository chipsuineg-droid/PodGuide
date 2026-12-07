import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

// Ephemeral per-instance fallback if DB is temporarily unreachable
const memoryStore = new Map<string, { views: number; likes: number }>()
const userLikesMemoryStore = new Set<string>() // key: `${userId}:${fileId}`

const EngagementPostSchema = z.object({
  fileId: z.string().min(1).max(160),
  action: z.enum(['view', 'like', 'unlike']),
})

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const fileIdsParam = searchParams.get('fileIds')

    const fileIds = fileIdsParam
      ? fileIdsParam
          .split(',')
          .map((id) => id.trim())
          .filter(Boolean)
          .slice(0, 100)
      : []

    const result: Record<string, { views: number; likes: number; userLiked: boolean }> = {}

    if (fileIds.length === 0) {
      return NextResponse.json({ engagement: result })
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const userId = user?.id || ''

    for (const id of fileIds) {
      const mem = memoryStore.get(id) || { views: 0, likes: 0 }
      result[id] = {
        views: mem.views,
        likes: mem.likes,
        userLiked: userId ? userLikesMemoryStore.has(`${userId}:${id}`) : false,
      }
    }

    try {
      const { data: dbData, error } = await supabase
        .from('library_resource_engagement')
        .select('file_id, views_count, likes_count')
        .in('file_id', fileIds)

      if (!error && dbData) {
        dbData.forEach((row: any) => {
          if (result[row.file_id]) {
            result[row.file_id].views = Math.max(result[row.file_id].views, row.views_count || 0)
            result[row.file_id].likes = Math.max(result[row.file_id].likes, row.likes_count || 0)
          } else {
            result[row.file_id] = {
              views: row.views_count || 0,
              likes: row.likes_count || 0,
              userLiked: false,
            }
          }
        })
      }

      if (userId) {
        const { data: likesData } = await supabase
          .from('library_resource_likes')
          .select('file_id')
          .eq('user_id', userId)
          .in('file_id', fileIds)

        if (likesData) {
          likesData.forEach((row: any) => {
            if (result[row.file_id]) {
              result[row.file_id].userLiked = true
            }
          })
        }
      }
    } catch {
      // Gracefully continue with memory store if database is offline
    }

    return NextResponse.json({ engagement: result })
  } catch {
    return NextResponse.json({ engagement: {} })
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const parsed = EngagementPostSchema.safeParse(await req.json().catch(() => null))
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid fileId or action' }, { status: 400 })
    }

    const { fileId, action } = parsed.data

    // Like / unlike requires an authenticated student account
    if ((action === 'like' || action === 'unlike') && !user) {
      return NextResponse.json({ error: 'Sign in to like resources' }, { status: 401 })
    }

    const userId = user?.id || 'anonymous'
    const current = memoryStore.get(fileId) || { views: 0, likes: 0 }
    let userLiked = user ? userLikesMemoryStore.has(`${userId}:${fileId}`) : false

    if (action === 'view') {
      current.views += 1
    } else if (action === 'like' && !userLiked) {
      current.likes += 1
      userLiked = true
      userLikesMemoryStore.add(`${userId}:${fileId}`)
    } else if (action === 'unlike' && userLiked) {
      current.likes = Math.max(0, current.likes - 1)
      userLiked = false
      userLikesMemoryStore.delete(`${userId}:${fileId}`)
    }
    memoryStore.set(fileId, current)

    try {
      if (action === 'view') {
        const { data: existing } = await supabase
          .from('library_resource_engagement')
          .select('views_count')
          .eq('file_id', fileId)
          .maybeSingle()

        const newViews = (existing?.views_count || 0) + 1
        await supabase.from('library_resource_engagement').upsert({
          file_id: fileId,
          views_count: Math.max(newViews, current.views),
          updated_at: new Date().toISOString(),
        })
      } else if (action === 'like' && user) {
        const { data: existing } = await supabase
          .from('library_resource_engagement')
          .select('likes_count')
          .eq('file_id', fileId)
          .maybeSingle()

        const newLikes = (existing?.likes_count || 0) + 1
        await supabase.from('library_resource_engagement').upsert({
          file_id: fileId,
          likes_count: Math.max(newLikes, current.likes),
          updated_at: new Date().toISOString(),
        })

        await supabase.from('library_resource_likes').upsert({
          file_id: fileId,
          user_id: user.id,
        })
      } else if (action === 'unlike' && user) {
        const { data: existing } = await supabase
          .from('library_resource_engagement')
          .select('likes_count')
          .eq('file_id', fileId)
          .maybeSingle()

        const newLikes = Math.max(0, (existing?.likes_count || 1) - 1)
        await supabase.from('library_resource_engagement').upsert({
          file_id: fileId,
          likes_count: newLikes,
          updated_at: new Date().toISOString(),
        })

        await supabase
          .from('library_resource_likes')
          .delete()
          .eq('file_id', fileId)
          .eq('user_id', user.id)
      }
    } catch {
      // Continue gracefully
    }

    return NextResponse.json({
      success: true,
      fileId,
      views: current.views,
      likes: current.likes,
      userLiked,
    })
  } catch {
    return NextResponse.json({ error: 'Failed to update engagement' }, { status: 500 })
  }
}

import { supabase } from '../lib/supabaseClient'

// Get vote counts from Supabase
export const getVoteCounts = async () => {
  // Get like count
  const { count: likeCount, error: likeError } = await supabase
    .from('votes')
    .select('*', { count: 'exact', head: true })
    .eq('vote_type', 'like')

  if (likeError) throw new Error('Failed to fetch like count')

  // Get love count
  const { count: loveCount, error: loveError } = await supabase
    .from('votes')
    .select('*', { count: 'exact', head: true })
    .eq('vote_type', 'love')

  if (loveError) throw new Error('Failed to fetch love count')

  return {
    like_count: likeCount || 0,
    love_count: loveCount || 0,
    total_count: (likeCount || 0) + (loveCount || 0)
  }
}

// Submit a new vote to Supabase
export const submitVote = async (voteType) => {
  const { data, error } = await supabase
    .from('votes')
    .insert([{ vote_type: voteType }])
    .select()

  if (error) throw new Error('Failed to submit vote')
  return data
}
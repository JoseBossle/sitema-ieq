import { createClient } from 'https://esm.sh/@supabase/supabase-js'

const supabaseUrl = 'https://qjjedkfwfosijcsovwlq.supabase.co/rest/v1/'
const supabaseKey = 'sb_publishable_AW40kMpIPRAcZ8VUEzWSAg_45y-zcmc'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
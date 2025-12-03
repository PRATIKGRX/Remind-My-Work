
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cwylnybysmurhmlmeope.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3eWxueWJ5c211cmhtbG1lb3BlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxNTUyNzQsImV4cCI6MjA3OTczMTI3NH0.FBJlkW05dh2ZGB--pRpB1hollAsFga3ANGLiqeZOt8o';
export const supabase = createClient(supabaseUrl, supabaseKey)
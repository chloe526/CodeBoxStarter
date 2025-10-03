
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  "https://eforgmhlwuegjqqidqku.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmb3JnbWhsd3VlZ2pxcWlkcWt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk1MTI3NjcsImV4cCI6MjA3NTA4ODc2N30.hIm0vkh6_pzDe8GwK_3v1PUYQiEC2vYyiM30PtAqc50"
)

export default supabase

let { data, error } = await supabase.from("users").select("*")
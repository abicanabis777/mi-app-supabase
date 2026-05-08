import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wawkpxidsluozuhuvsga.supabase.co'
const supabaseKey = 'sb_publishable_tWRxb_WQkXbFi75isLk_4Q_-F03RJik'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()

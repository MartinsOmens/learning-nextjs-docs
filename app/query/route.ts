import { supabase } from '@/lib/supabase'

export async function GET() {
  const { data, error } = await supabase
    .from('invoices')
    .select(`
      amount,
      customers ( name )
    `)
    .eq('amount', 666)

   

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(data)
}
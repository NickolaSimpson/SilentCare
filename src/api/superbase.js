import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jehwadyvgbxhmyrynivj.supabase.co";
const supabaseAnonKey = "sb_publishable_bMHLG5qdA1ZNf7gs594ESw_1YEUE0cQ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

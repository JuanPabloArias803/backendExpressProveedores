const supabase = require("../config/supabaseClient");

const TABLE = "proveedores";

const ProveedorModel = {
  async create(data) {
    return await supabase.from(TABLE).insert([data]).select().single();
  },

  async getAll() {
    return await supabase.from(TABLE).select("*");
  },

  async getById(id) {
    return await supabase.from(TABLE).select("*").eq("id_proveedor", id).single();
  },

  async update(id, data) {
    return await supabase.from(TABLE).update(data).eq("id_proveedor", id).select().single();
  },

  async delete(id) {
    return await supabase.from(TABLE).delete().eq("id_proveedor", id);
  }
};

module.exports = ProveedorModel;
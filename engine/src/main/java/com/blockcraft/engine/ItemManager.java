package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.Material;
import org.bukkit.NamespacedKey;
import org.bukkit.inventory.ItemStack;
import org.bukkit.inventory.meta.ItemMeta;
import org.bukkit.persistence.PersistentDataType;

import java.util.ArrayList;
import java.util.List;

/** Cria itens definidos no JSON e resolve suas habilidades pelo PDC. */
public final class ItemManager {

    private final BlockCraftEngine plugin;
    private final NamespacedKey key;

    public ItemManager(BlockCraftEngine plugin) {
        this.plugin = plugin;
        this.key = new NamespacedKey(plugin, "custom_item");
    }

    /** Cria o ItemStack de um item definido no projeto. */
    public ItemStack create(String id) {
        JsonObject definition = plugin.getItemDef(id);
        if (definition == null) return null;

        String materialName = definition.has("material") ? definition.get("material").getAsString() : "STICK";
        Material material = Material.matchMaterial(materialName);
        if (material == null) material = Material.STICK;

        int amount = definition.has("amount") ? definition.get("amount").getAsInt() : 1;
        ItemStack stack = new ItemStack(material, Math.max(1, Math.min(64, amount)));

        ItemMeta meta = stack.getItemMeta();
        if (meta != null) {
            String name = definition.has("name") ? definition.get("name").getAsString() : id;
            meta.setDisplayName(name.replace('&', '§'));

            List<String> lore = new ArrayList<>();
            JsonArray lines = definition.getAsJsonArray("lore");
            if (lines != null) {
                for (JsonElement line : lines) lore.add(line.getAsString().replace('&', '§'));
            }
            meta.setLore(lore);
            meta.getPersistentDataContainer().set(key, PersistentDataType.STRING, id);
            stack.setItemMeta(meta);
        }
        return stack;
    }

    /** Retorna o id do item na mão, se ele tiver sido criado pelo motor. */
    public String idOf(ItemStack stack) {
        if (stack == null || !stack.hasItemMeta()) return null;
        ItemMeta meta = stack.getItemMeta();
        if (meta == null || !meta.getPersistentDataContainer().has(key, PersistentDataType.STRING)) return null;
        return meta.getPersistentDataContainer().get(key, PersistentDataType.STRING);
    }

    /** Retorna o corpo da habilidade que corresponde ao gatilho. */
    public JsonArray abilitiesFor(ItemStack stack, String trigger) {
        String id = idOf(stack);
        if (id == null) return null;
        JsonObject definition = plugin.getItemDef(id);
        if (definition == null) return null;
        JsonArray abilities = definition.getAsJsonArray("abilities");
        if (abilities == null) return null;
        for (JsonElement element : abilities) {
            JsonObject ability = element.getAsJsonObject();
            String type = ability.has("trigger") ? ability.get("trigger").getAsString() : "";
            if (type.equals(trigger)) return ability.getAsJsonArray("body");
        }
        return null;
    }
}

package com.blockcraft.engine;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import org.bukkit.Material;
import org.bukkit.NamespacedKey;
import org.bukkit.inventory.ItemStack;
import org.bukkit.inventory.meta.ItemMeta;
import org.bukkit.persistence.PersistentDataType;
import org.bukkit.plugin.Plugin;

import java.util.ArrayList;
import java.util.List;

/** Cria itens definidos no JSON e resolve suas habilidades pelo PDC. */
public final class ItemManager {

    private final BlockCraftEngine plugin;
    private final NamespacedKey key;

    public ItemManager(BlockCraftEngine plugin) {
        this.plugin = plugin;
        this.key = new NamespacedKey((Plugin) plugin, "custom_item");
    }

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

        JsonArray enchantments = definition.getAsJsonArray("enchantments");
        if (enchantments != null) {
            for (JsonElement element : enchantments) {
                if (!element.isJsonObject()) continue;
                JsonObject enchant = element.getAsJsonObject();
                String enchantId = enchant.has("id") ? enchant.get("id").getAsString() : "";
                int level = enchant.has("level") ? enchant.get("level").getAsInt() : 1;
                plugin.getEnchantmentManager().apply(stack, enchantId, level);
            }
        }
        return stack;
    }

    public String idOf(ItemStack stack) {
        if (stack == null || !stack.hasItemMeta()) return null;
        ItemMeta meta = stack.getItemMeta();
        if (meta == null || !meta.getPersistentDataContainer().has(key, PersistentDataType.STRING)) return null;
        return meta.getPersistentDataContainer().get(key, PersistentDataType.STRING);
    }

    public List<JsonArray> abilitiesListFor(ItemStack stack, String trigger) {
        List<JsonArray> result = new ArrayList<>();
        String id = idOf(stack);
        if (id == null) return result;
        JsonObject definition = plugin.getItemDef(id);
        if (definition == null) return result;
        JsonArray abilities = definition.getAsJsonArray("abilities");
        if (abilities == null) return result;
        for (JsonElement element : abilities) {
            if (!element.isJsonObject()) continue;
            JsonObject ability = element.getAsJsonObject();
            String type = ability.has("trigger") ? ability.get("trigger").getAsString() : "";
            if (!type.equals(trigger) || !ability.has("body") || !ability.get("body").isJsonArray()) continue;
            result.add(ability.getAsJsonArray("body"));
        }
        return result;
    }

    public JsonArray abilitiesFor(ItemStack stack, String trigger) {
        String id = idOf(stack);
        if (id == null) return null;
        JsonObject definition = plugin.getItemDef(id);
        if (definition == null) return null;
        JsonArray abilities = definition.getAsJsonArray("abilities");
        if (abilities == null) return null;
        for (JsonElement element : abilities) {
            if (!element.isJsonObject()) continue;
            JsonObject ability = element.getAsJsonObject();
            String type = ability.has("trigger") ? ability.get("trigger").getAsString() : "";
            if (type.equals(trigger)) return ability.getAsJsonArray("body");
        }
        return null;
    }
}

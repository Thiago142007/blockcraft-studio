/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.google.gson.JsonArray
 *  com.google.gson.JsonElement
 *  com.google.gson.JsonObject
 *  org.bukkit.Bukkit
 *  org.bukkit.Material
 *  org.bukkit.command.CommandSender
 *  org.bukkit.entity.Player
 *  org.bukkit.event.Event
 *  org.bukkit.event.inventory.InventoryClickEvent
 *  org.bukkit.event.inventory.InventoryDragEvent
 *  org.bukkit.inventory.Inventory
 *  org.bukkit.inventory.InventoryHolder
 *  org.bukkit.inventory.ItemStack
 */
package com.blockcraft.engine;

import com.blockcraft.engine.BlockCraftEngine;
import com.blockcraft.engine.Context;
import com.blockcraft.engine.GuiHolder;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import java.util.Map;
import org.bukkit.Bukkit;
import org.bukkit.Material;
import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.event.Event;
import org.bukkit.event.inventory.InventoryClickEvent;
import org.bukkit.event.inventory.InventoryDragEvent;
import org.bukkit.inventory.Inventory;
import org.bukkit.inventory.InventoryHolder;
import org.bukkit.inventory.ItemStack;

public final class GuiManager {
    private final BlockCraftEngine plugin;

    public GuiManager(BlockCraftEngine blockCraftEngine) {
        this.plugin = blockCraftEngine;
    }

    public void open(Player player, String string) {
        if (player == null || string == null) {
            return;
        }
        JsonObject jsonObject = this.plugin.getGuiDef(string);
        if (jsonObject == null) {
            this.plugin.getLogger().warning("Interface n\u00e3o encontrada: " + string);
            return;
        }
        String string2 = jsonObject.has("title") ? jsonObject.get("title").getAsString() : string;
        string2 = string2.replace('&', '\u00a7');
        int n = jsonObject.has("slots") ? jsonObject.get("slots").getAsInt() : 27;
        n = Math.max(9, Math.min(54, Math.round((float)n / 9.0f) * 9));
        GuiHolder guiHolder = new GuiHolder(string);
        Inventory inventory = Bukkit.createInventory((InventoryHolder)guiHolder, (int)n, (String)string2);
        guiHolder.setInventory(inventory);
        JsonArray jsonArray = jsonObject.getAsJsonArray("items");
        if (jsonArray != null) {
            for (JsonElement jsonElement : jsonArray) {
                String string3;
                ItemStack itemStack;
                JsonObject jsonObject2;
                int n2;
                if (!jsonElement.isJsonObject() || (n2 = (jsonObject2 = jsonElement.getAsJsonObject()).has("slot") ? jsonObject2.get("slot").getAsInt() : -1) < 0 || n2 >= n || (itemStack = this.createStack(string3 = jsonObject2.has("item") ? jsonObject2.get("item").getAsString() : "")) == null) continue;
                int n3 = jsonObject2.has("amount") ? jsonObject2.get("amount").getAsInt() : 1;
                itemStack.setAmount(Math.max(1, Math.min(64, n3)));
                inventory.setItem(n2, itemStack);
            }
        }
        player.openInventory(inventory);
    }

    private ItemStack createStack(String string) {
        if (string == null || string.trim().isEmpty()) {
            return null;
        }
        if (this.plugin.getItemDef(string) != null) {
            return this.plugin.getItemManager().create(string);
        }
        Material material = Material.matchMaterial((String)string.trim().toUpperCase());
        return material == null ? null : new ItemStack(material);
    }

    public void handleClick(InventoryClickEvent inventoryClickEvent) {
        Player player;
        String string;
        Inventory inventory = inventoryClickEvent.getInventory();
        if (inventory == null || !(inventory.getHolder() instanceof GuiHolder)) {
            return;
        }
        inventoryClickEvent.setCancelled(true);
        int n = inventoryClickEvent.getRawSlot();
        if (n < 0 || n >= inventory.getSize()) {
            return;
        }
        GuiHolder guiHolder = (GuiHolder)inventory.getHolder();
        JsonObject jsonObject = this.plugin.getGuiDef(guiHolder.getId());
        if (jsonObject == null) {
            return;
        }
        JsonObject jsonObject2 = this.slotAt(jsonObject, n);
        if (jsonObject2 == null) {
            return;
        }
        boolean bl = jsonObject2.has("pickup") && jsonObject2.get("pickup").getAsBoolean();
        String string2 = string = jsonObject2.has("onClick") ? jsonObject2.get("onClick").getAsString() : "none";
        if (bl && "none".equals(string)) {
            inventoryClickEvent.setCancelled(false);
            return;
        }
        Player player2 = player = inventoryClickEvent.getWhoClicked() instanceof Player ? (Player)inventoryClickEvent.getWhoClicked() : null;
        if (player == null) {
            return;
        }
        ItemStack itemStack = inventoryClickEvent.getCurrentItem();
        if ("give".equals(string)) {
            this.giveCopy(player, itemStack);
        } else if ("open_gui".equals(string)) {
            String string3 = jsonObject2.has("target") ? jsonObject2.get("target").getAsString() : "";
            this.open(player, string3);
        } else if ("close".equals(string)) {
            player.closeInventory();
        } else if ("run".equals(string) && itemStack != null) {
            Context context = new Context(player, (CommandSender)player, null, (Event)inventoryClickEvent, itemStack);
            context.itemId = this.plugin.getItemManager().idOf(itemStack);
            JsonArray jsonArray = jsonObject2.getAsJsonArray("body");
            this.plugin.getRunner().run(jsonArray, context);
        }
    }

    public void handleDrag(InventoryDragEvent inventoryDragEvent) {
        Inventory inventory = inventoryDragEvent.getInventory();
        if (inventory != null && inventory.getHolder() instanceof GuiHolder) {
            inventoryDragEvent.setCancelled(true);
        }
    }

    public void giveCopy(Player player, ItemStack itemStack) {
        if (player == null || itemStack == null || itemStack.getType().isAir()) {
            return;
        }
        ItemStack itemStack2 = itemStack.clone();
        for (Map.Entry entry : player.getInventory().addItem(new ItemStack[]{itemStack2}).entrySet()) {
            player.getWorld().dropItemNaturally(player.getLocation(), (ItemStack)entry.getValue());
        }
    }

    private JsonObject slotAt(JsonObject jsonObject, int n) {
        JsonArray jsonArray = jsonObject.getAsJsonArray("items");
        if (jsonArray == null) {
            return null;
        }
        for (JsonElement jsonElement : jsonArray) {
            JsonObject jsonObject2;
            int n2;
            if (!jsonElement.isJsonObject() || (n2 = (jsonObject2 = jsonElement.getAsJsonObject()).has("slot") ? jsonObject2.get("slot").getAsInt() : -1) != n) continue;
            return jsonObject2;
        }
        return null;
    }
}

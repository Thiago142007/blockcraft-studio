/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.google.gson.JsonArray
 *  com.google.gson.JsonElement
 *  com.google.gson.JsonObject
 *  net.kyori.adventure.text.Component
 *  org.bukkit.Bukkit
 *  org.bukkit.GameMode
 *  org.bukkit.Location
 *  org.bukkit.Material
 *  org.bukkit.Sound
 *  org.bukkit.World
 *  org.bukkit.block.Block
 *  org.bukkit.command.CommandSender
 *  org.bukkit.enchantments.Enchantment
 *  org.bukkit.entity.Player
 *  org.bukkit.event.Cancellable
 *  org.bukkit.event.block.BlockBreakEvent
 *  org.bukkit.inventory.ItemStack
 *  org.bukkit.plugin.Plugin
 *  org.bukkit.potion.PotionEffect
 *  org.bukkit.potion.PotionEffectType
 */
package com.blockcraft.engine;

import com.blockcraft.engine.BlockCraftEngine;
import com.blockcraft.engine.Context;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import net.kyori.adventure.text.Component;
import org.bukkit.Bukkit;
import org.bukkit.GameMode;
import org.bukkit.Location;
import org.bukkit.Material;
import org.bukkit.Sound;
import org.bukkit.World;
import org.bukkit.block.Block;
import org.bukkit.command.CommandSender;
import org.bukkit.enchantments.Enchantment;
import org.bukkit.entity.Player;
import org.bukkit.event.Cancellable;
import org.bukkit.event.block.BlockBreakEvent;
import org.bukkit.inventory.ItemStack;
import org.bukkit.plugin.Plugin;
import org.bukkit.potion.PotionEffect;
import org.bukkit.potion.PotionEffectType;
import org.bukkit.util.Vector;

public final class ScriptRunner {
    private final BlockCraftEngine plugin;
    private final Map<UUID, Context> pendingFunctions = new ConcurrentHashMap<UUID, Context>();

    public ScriptRunner(BlockCraftEngine blockCraftEngine) {
        this.plugin = blockCraftEngine;
    }

    public void requestFunction(Player player, Context context) {
        if (player == null) {
            return;
        }
        this.pendingFunctions.put(player.getUniqueId(), context);
        player.sendMessage("\u00a77Digite no chat os comandos do seu .mcfunction (use ; entre eles).");
    }

    public boolean consumeFunction(Player player, String string) {
        if (player == null) {
            return false;
        }
        Context context = this.pendingFunctions.remove(player.getUniqueId());
        if (context == null) {
            return false;
        }
        String string2 = string;
        Bukkit.getScheduler().runTask((Plugin)this.plugin, () -> this.runFunction(string2, context));
        return true;
    }

    private void runFunction(String string, Context context) {
        if (string == null || context.player == null) {
            return;
        }
        String[] stringArray = string.split("[\\r\\n;]+");
        int n = 0;
        for (String string2 : stringArray) {
            if (++n > 50) break;
            String string3 = context.replace(string2).trim();
            if (string3.isEmpty() || string3.startsWith("#")) continue;
            if (string3.startsWith("/")) {
                string3 = string3.substring(1);
            }
            Bukkit.dispatchCommand((CommandSender)Bukkit.getConsoleSender(), (String)string3);
        }
    }

    private Block targetBlock(Context context) {
        if (context.event instanceof BlockBreakEvent) {
            return ((BlockBreakEvent)context.event).getBlock();
        }
        if (context.player == null) {
            return null;
        }
        return context.player.getTargetBlock((Set)null, 6);
    }

    /** Executa uma regra genérica se a condição for verdadeira. */
    public void checkRule(JsonObject rule, Context context) {
        if (rule == null) return;
        JsonObject condition = rule.has("condition") && rule.get("condition").isJsonObject()
                ? rule.getAsJsonObject("condition") : null;
        if (!evaluate(condition, context)) return;
        run(rule.getAsJsonArray("actions"), context);
    }

    public void run(JsonArray jsonArray, Context context) {
        if (jsonArray == null || !context.enterDepth()) {
            return;
        }
        try {
            context.stateResolver = key -> plugin.getRpgManager().state(context.player, key);
            this.execute(jsonArray, context);
        }
        finally {
            context.exitDepth();
        }
    }

    private void execute(JsonArray jsonArray, Context context) {
        for (JsonElement jsonElement : jsonArray) {
            if (!context.consumeOperation()) {
                this.plugin.getLogger().warning("Limite de opera\u00e7\u00f5es atingido \u2014 execu\u00e7\u00e3o interrompida.");
                break;
            }
            if (jsonElement == null || !jsonElement.isJsonObject()) continue;
            this.executeNode(jsonElement.getAsJsonObject(), context);
        }
    }

    private void executeNode(JsonObject jsonObject, Context context) {
        String string;
        switch (string = this.str(jsonObject, "op")) {
            case "send_message": {
                String string2 = context.replace(this.str(jsonObject, "text"));
                String string3 = this.str(jsonObject, "target");
                if ("all".equals(string3)) {
                    Bukkit.broadcastMessage((String)string2);
                    break;
                }
                if ("console".equals(string3)) {
                    Bukkit.getConsoleSender().sendMessage(string2);
                    break;
                }
                if (context.player == null) break;
                context.player.sendMessage(string2);
                break;
            }
            case "give_item": {
                ItemStack itemStack;
                if (context.player == null || (itemStack = this.plugin.getItemManager().create(this.str(jsonObject, "item"))) == null) break;
                itemStack.setAmount(Math.max(1, Math.min(64, this.num(jsonObject, "amount", 1))));
                Map<Integer, ItemStack> leftover = context.player.getInventory().addItem(itemStack);
                for (ItemStack itemStack2 : leftover.values()) {
                    context.player.getWorld().dropItemNaturally(context.player.getLocation(), itemStack2);
                }
                break;
            }
            case "console_command": {
                String string4 = context.replace(this.str(jsonObject, "command"));
                if (string4.isEmpty()) break;
                Bukkit.dispatchCommand((CommandSender)Bukkit.getConsoleSender(), (String)string4);
                break;
            }
            case "play_sound": {
                if (context.player == null) break;
                try {
                    Sound sound = Sound.valueOf((String)this.str(jsonObject, "sound"));
                    float f = (float)this.dbl(jsonObject, "volume", 1.0);
                    float f2 = (float)this.dbl(jsonObject, "pitch", 1.0);
                    context.player.playSound(context.player.getLocation(), sound, f, f2);
                }
                catch (IllegalArgumentException illegalArgumentException) {
                    this.plugin.getLogger().warning("Som inv\u00e1lido: " + this.str(jsonObject, "sound"));
                }
                break;
            }
            case "teleport": {
                if (context.player == null) break;
                Location location = context.player.getLocation();
                Location location2 = location.clone();
                location2.setX(this.coordinate(this.str(jsonObject, "x"), location.getX()));
                location2.setY(this.coordinate(this.str(jsonObject, "y"), location.getY()));
                location2.setZ(this.coordinate(this.str(jsonObject, "z"), location.getZ()));
                context.player.teleport(location2);
                break;
            }
            case "heal": {
                if (context.player == null) break;
                context.player.setHealth(context.player.getMaxHealth());
                break;
            }
            case "feed": {
                if (context.player == null) break;
                context.player.setFoodLevel(20);
                break;
            }
            case "effect": {
                PotionEffectType potionEffectType;
                if (context.player == null || (potionEffectType = PotionEffectType.getByName((String)this.str(jsonObject, "potion").toUpperCase())) == null) break;
                int n = Math.max(1, this.num(jsonObject, "duration", 30)) * 20;
                int n2 = Math.max(0, this.num(jsonObject, "amplifier", 0));
                context.player.addPotionEffect(new PotionEffect(potionEffectType, n, n2));
                break;
            }
            case "kick": {
                if (context.player == null) break;
                context.player.kickPlayer(context.replace(this.str(jsonObject, "reason")));
                break;
            }
            case "set_block": {
                if (context.player == null) break;
                World world = context.player.getWorld();
                Location location = context.player.getLocation();
                int n = (int)this.coordinate(this.str(jsonObject, "x"), location.getX());
                int n3 = (int)this.coordinate(this.str(jsonObject, "y"), location.getY());
                int n4 = (int)this.coordinate(this.str(jsonObject, "z"), location.getZ());
                Material material = Material.matchMaterial((String)this.str(jsonObject, "material"));
                if (material == null) break;
                Block block = world.getBlockAt(n, n3, n4);
                block.setType(material);
                break;
            }
            case "cancel_event": {
                if (!(context.event instanceof Cancellable)) break;
                ((Cancellable)context.event).setCancelled(true);
                break;
            }
            case "give_xp": {
                if (context.player == null) break;
                context.player.giveExp(this.num(jsonObject, "amount", 10));
                break;
            }
            case "set_gamemode": {
                if (context.player == null) break;
                try {
                    context.player.setGameMode(GameMode.valueOf((String)this.str(jsonObject, "mode").toUpperCase()));
                }
                catch (IllegalArgumentException illegalArgumentException) {
                    this.plugin.getLogger().warning("Modo de jogo inv\u00e1lido: " + this.str(jsonObject, "mode"));
                }
                break;
            }
            case "clear_inventory": {
                if (context.player == null) break;
                context.player.getInventory().clear();
                break;
            }
            case "enchant_held": {
                Enchantment enchantment;
                ItemStack itemStack;
                if (context.player == null || (itemStack = context.player.getInventory().getItemInMainHand()).getType().isAir() || (enchantment = Enchantment.getByName((String)this.str(jsonObject, "enchant").toUpperCase())) == null) break;
                itemStack.addEnchantment(enchantment, Math.max(1, this.num(jsonObject, "level", 1)));
                break;
            }
            case "set_time": {
                if (context.player == null) break;
                context.player.getWorld().setTime(switch (this.str(jsonObject, "time").toLowerCase()) {
                    case "night" -> 13000L;
                    case "sunset" -> 12000L;
                    case "midnight" -> 18000L;
                    default -> 1000L;
                });
                break;
            }
            case "set_weather": {
                if (context.player == null) break;
                String string5 = this.str(jsonObject, "weather").toLowerCase();
                if ("clear".equals(string5)) {
                    context.player.getWorld().setStorm(false);
                    context.player.getWorld().setThundering(false);
                    break;
                }
                context.player.getWorld().setStorm(true);
                context.player.getWorld().setThundering("thunder".equals(string5));
                break;
            }
            case "title": {
                if (context.player == null) break;
                String string6 = context.replace(this.str(jsonObject, "title"));
                String string7 = context.replace(this.str(jsonObject, "subtitle"));
                int n = Math.max(1, this.num(jsonObject, "stay", 3)) * 20;
                context.player.sendTitle(string6, string7, 10, n, 10);
                break;
            }
            case "actionbar": {
                if (context.player == null) break;
                context.player.sendActionBar((Component)Component.text((String)context.replace(this.str(jsonObject, "text"))));
                break;
            }
            case "if": {
                JsonObject jsonObject2 = jsonObject.has("condition") && jsonObject.get("condition").isJsonObject() ? jsonObject.getAsJsonObject("condition") : null;
                JsonArray jsonArray = this.evaluate(jsonObject2, context) ? this.arr(jsonObject, "then") : this.arr(jsonObject, "else");
                this.run(jsonArray, context);
                break;
            }
            case "repeat": {
                int n = Math.max(1, Math.min(20, this.num(jsonObject, "count", 3)));
                JsonArray jsonArray = this.arr(jsonObject, "body");
                for (int i = 0; i < n; ++i) {
                    this.run(jsonArray, context);
                }
                break;
            }
            case "apply_enchant": {
                if (context.player == null) break;
                ItemStack itemStack = context.player.getInventory().getItemInMainHand();
                this.plugin.getEnchantmentManager().apply(itemStack, this.str(jsonObject, "enchant"), this.num(jsonObject, "level", 1));
                break;
            }
            case "run_mcfunction": {
                String string8 = this.str(jsonObject, "mode");
                if ("chat".equals(string8)) {
                    this.requestFunction(context.player, context);
                    break;
                }
                this.runFunction(this.str(jsonObject, "text"), context);
                break;
            }
            case "break_tree": {
                Block block = this.targetBlock(context);
                if (block == null) break;
                this.plugin.getMiningManager().breakTree(block, context.player, context.item, this.num(jsonObject, "limit", 64));
                break;
            }
            case "break_vein": {
                Block block = this.targetBlock(context);
                if (block == null) break;
                this.plugin.getMiningManager().breakVein(block, context.player, context.item, this.num(jsonObject, "limit", 64));
                break;
            }
            case "break_radius": {
                Block block = this.targetBlock(context);
                if (block == null) break;
                this.plugin.getMiningManager().breakRadius(block, context.player, context.item, this.num(jsonObject, "radius", 1), this.num(jsonObject, "limit", 64));
                break;
            }
            case "open_gui": {
                this.plugin.getGuiManager().open(context.player, this.str(jsonObject, "gui"));
                break;
            }
            case "give_gui_item": {
                this.plugin.getGuiManager().giveCopy(context.player, context.item);
                break;
            }
            case "cooldown": {
                if (context.player != null) {
                    plugin.getAbilityManager().setCooldown(context.player, context.abilityId,
                            this.num(jsonObject, "seconds", 0));
                }
                break;
            }
            case "set_race": {
                if (context.player == null) break;
                String raceId = this.str(jsonObject, "race");
                this.plugin.getRpgManager().setRace(context.player, raceId);
                context.raceId = raceId.toLowerCase();
                break;
            }
            case "display_create": {
                if (context.player == null) break;
                Location origin = context.player.getLocation().clone();
                Location location = origin.add(new Vector(this.num(jsonObject, "x", 0),
                        this.num(jsonObject, "y", 1), this.num(jsonObject, "z", 2)));
                this.plugin.getDisplayManager().create(this.str(jsonObject, "display"), location);
                break;
            }
            case "display_move": {
                Vector offset = new Vector(this.dbl(jsonObject, "x", 0), this.dbl(jsonObject, "y", 0), this.dbl(jsonObject, "z", 0));
                this.plugin.getDisplayManager().move(this.str(jsonObject, "display"), offset);
                break;
            }
            case "display_rotate": {
                this.plugin.getDisplayManager().rotate(this.str(jsonObject, "display"), (float) this.dbl(jsonObject, "degrees", 45));
                break;
            }
            case "display_style": {
                JsonObject style = jsonObject.has("style") && jsonObject.get("style").isJsonObject()
                        ? jsonObject.getAsJsonObject("style") : jsonObject;
                this.plugin.getDisplayManager().style(this.str(jsonObject, "display"), style);
                break;
            }
            case "display_remove": {
                this.plugin.getDisplayManager().remove(this.str(jsonObject, "display"));
                break;
            }
            case "launch_projectile": {
                if (context.player == null) break;
                this.plugin.getDisplayManager().launch(this.str(jsonObject, "projectile"), context.player);
                break;
            }
            case "state_set": {
                if (context.player != null) {
                    plugin.getRpgManager().setState(context.player, this.str(jsonObject, "key"),
                            String.valueOf(context.replace(String.valueOf(this.str(jsonObject, "value")))));
                }
                break;
            }
            case "state_inc": {
                if (context.player != null) {
                    String key = this.str(jsonObject, "key");
                    double current = plugin.getRpgManager().stateNumber(context.player, key);
                    double amount = this.dbl(jsonObject, "amount", 0);
                    double result = current + amount;
                    plugin.getRpgManager().setState(context.player, key,
                            result == Math.rint(result) ? String.valueOf((long) result) : String.valueOf(result));
                }
                break;
            }
            case "var_set": {
                context.variables.put(this.str(jsonObject, "name").toLowerCase(),
                        context.replace(String.valueOf(this.str(jsonObject, "value"))));
                break;
            }
            default: {
                this.plugin.getLogger().warning("Opera\u00e7\u00e3o desconhecida no script: " + string);
            }
        }
    }

    private boolean evaluate(JsonObject jsonObject, Context context) {
        if (jsonObject == null) {
            return false;
        }
        switch (this.str(jsonObject, "type")) {
            case "arg_equals": {
                return context.arg(this.num(jsonObject, "index", 0)).equalsIgnoreCase(context.replace(this.str(jsonObject, "value")));
            }
            case "has_permission": {
                String string = context.replace(this.str(jsonObject, "value"));
                return context.player != null && !string.isEmpty() && context.player.hasPermission(string);
            }
            case "is_op": {
                return context.player != null && context.player.isOp();
            }
            case "chance": {
                return Math.random() < this.dbl(jsonObject, "value", 0.0);
            }
            case "player_name_equals": {
                return context.player != null && context.player.getName().equalsIgnoreCase(context.replace(this.str(jsonObject, "value")));
            }
            case "has_item": {
                if (context.player == null) {
                    return false;
                }
                String string = context.replace(this.str(jsonObject, "value"));
                for (ItemStack itemStack : context.player.getInventory().getContents()) {
                    if (!string.equals(this.plugin.getItemManager().idOf(itemStack))) continue;
                    return true;
                }
                return false;
            }
            case "gamemode_equals": {
                return context.player != null && context.player.getGameMode().name().equalsIgnoreCase(this.str(jsonObject, "value"));
            }
            case "world_equals": {
                return context.player != null && context.player.getWorld().getName().equalsIgnoreCase(context.replace(this.str(jsonObject, "value")));
            }
            case "has_enchant": {
                if (context.player == null) {
                    return false;
                }
                ItemStack itemStack = context.player.getInventory().getItemInMainHand();
                return this.plugin.getEnchantmentManager().has(itemStack, context.replace(this.str(jsonObject, "value")), 1);
            }
            case "race_equals": {
                if (context.player == null) return false;
                return this.plugin.getRpgManager().raceId(context.player)
                        .equalsIgnoreCase(context.replace(this.str(jsonObject, "value")));
            }
            case "display_exists": {
                return this.plugin.getDisplayManager().locationOf(context.replace(this.str(jsonObject, "value"))) != null;
            }
            case "ability_ready": {
                return true;
            }
            case "state_equals": {
                if (context.player == null) return false;
                return plugin.getRpgManager().state(context.player, this.str(jsonObject, "key"))
                        .equalsIgnoreCase(context.replace(this.str(jsonObject, "value")));
            }
            case "state_gte": {
                if (context.player == null) return false;
                return plugin.getRpgManager().stateNumber(context.player, this.str(jsonObject, "key"))
                        >= parseNumber(context.replace(this.str(jsonObject, "value")));
            }
            case "state_lte": {
                if (context.player == null) return false;
                return plugin.getRpgManager().stateNumber(context.player, this.str(jsonObject, "key"))
                        <= parseNumber(context.replace(this.str(jsonObject, "value")));
            }
            case "compare": {
                Object left = valueOfCondition(this.str(jsonObject, "left"), context);
                Object right = valueOfCondition(this.str(jsonObject, "right"), context);
                return compare(this.str(jsonObject, "op"), left, right);
            }
            case "and": {
                JsonObject a = jsonObject.has("left") && jsonObject.get("left").isJsonObject() ? jsonObject.getAsJsonObject("left") : null;
                JsonObject b = jsonObject.has("right") && jsonObject.get("right").isJsonObject() ? jsonObject.getAsJsonObject("right") : null;
                return evaluate(a, context) && evaluate(b, context);
            }
            case "or": {
                JsonObject a = jsonObject.has("left") && jsonObject.get("left").isJsonObject() ? jsonObject.getAsJsonObject("left") : null;
                JsonObject b = jsonObject.has("right") && jsonObject.get("right").isJsonObject() ? jsonObject.getAsJsonObject("right") : null;
                return evaluate(a, context) || evaluate(b, context);
            }
            case "not": {
                JsonObject inner = jsonObject.has("value") && jsonObject.get("value").isJsonObject() ? jsonObject.getAsJsonObject("value") : null;
                return !evaluate(inner, context);
            }
        }
        return false;
    }

    private double parseNumber(String value) {
        try { return Double.parseDouble(value); } catch (NumberFormatException e) { return 0; }
    }

    private Object valueOfCondition(String raw, Context context) {
        String value = context.replace(raw == null ? "" : raw);
        if (value.matches("-?\\d+(\\.\\d+)?")) return parseNumber(value);
        return value;
    }

    private boolean compare(String op, Object left, Object right) {
        if (left instanceof Number || right instanceof Number) {
            double a = left instanceof Number ? ((Number) left).doubleValue() : parseNumber(String.valueOf(left));
            double b = right instanceof Number ? ((Number) right).doubleValue() : parseNumber(String.valueOf(right));
            switch (op) {
                case "gt": return a > b;
                case "gte": return a >= b;
                case "lt": return a < b;
                case "lte": return a <= b;
                case "neq": return a != b;
                default: return a == b;
            }
        }
        boolean equal = String.valueOf(left).equalsIgnoreCase(String.valueOf(right));
        return "neq".equals(op) ? !equal : equal;
    }

    private double coordinate(String string, double d) {
        if (string == null || string.isEmpty()) {
            return d;
        }
        String string2 = string.trim();
        if (string2.startsWith("~")) {
            String string3 = string2.substring(1);
            if (string3.isEmpty()) {
                return d;
            }
            return d + this.parseDouble(string3, 0.0);
        }
        return this.parseDouble(string2, d);
    }

    private double parseDouble(String string, double d) {
        try {
            return Double.parseDouble(string);
        }
        catch (NumberFormatException numberFormatException) {
            return d;
        }
    }

    private String str(JsonObject jsonObject, String string) {
        JsonElement jsonElement = jsonObject.get(string);
        return jsonElement != null && !jsonElement.isJsonNull() ? jsonElement.getAsString() : "";
    }

    private JsonArray arr(JsonObject jsonObject, String string) {
        JsonElement jsonElement = jsonObject.get(string);
        return jsonElement != null && jsonElement.isJsonArray() ? jsonElement.getAsJsonArray() : new JsonArray();
    }

    private int num(JsonObject jsonObject, String string, int n) {
        JsonElement jsonElement = jsonObject.get(string);
        if (jsonElement == null || !jsonElement.isJsonPrimitive()) {
            return n;
        }
        try {
            return jsonElement.getAsInt();
        }
        catch (NumberFormatException numberFormatException) {
            return n;
        }
    }

    private double dbl(JsonObject jsonObject, String string, double d) {
        JsonElement jsonElement = jsonObject.get(string);
        if (jsonElement == null || !jsonElement.isJsonPrimitive()) {
            return d;
        }
        try {
            return jsonElement.getAsDouble();
        }
        catch (NumberFormatException numberFormatException) {
            return d;
        }
    }
}

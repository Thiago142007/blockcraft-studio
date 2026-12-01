/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.bukkit.Keyed
 *  org.bukkit.Material
 *  org.bukkit.Tag
 *  org.bukkit.block.Block
 *  org.bukkit.block.BlockFace
 *  org.bukkit.entity.Player
 *  org.bukkit.inventory.ItemStack
 */
package com.blockcraft.engine;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.function.Predicate;
import org.bukkit.Keyed;
import org.bukkit.Material;
import org.bukkit.Tag;
import org.bukkit.block.Block;
import org.bukkit.block.BlockFace;
import org.bukkit.entity.Player;
import org.bukkit.inventory.ItemStack;

public final class MiningManager {
    private static final BlockFace[] FACES = new BlockFace[]{BlockFace.UP, BlockFace.DOWN, BlockFace.NORTH, BlockFace.SOUTH, BlockFace.EAST, BlockFace.WEST};

    public int breakTree(Block block, Player player, ItemStack itemStack, int n) {
        if (block == null) {
            return 0;
        }
        int n2 = this.clamp(n);
        Set<Block> set = this.connected(block, material -> Tag.LOGS.isTagged(material), n2);
        ArrayList<Block> arrayList = new ArrayList<Block>(set);
        for (Block block2 : new ArrayList<Block>(set)) {
            for (int i = -2; i <= 2 && arrayList.size() < n2; ++i) {
                for (int j = -2; j <= 2 && arrayList.size() < n2; ++j) {
                    for (int k = -2; k <= 2 && arrayList.size() < n2; ++k) {
                        Block block3 = block2.getRelative(i, j, k);
                        if (!Tag.LEAVES.isTagged(block3.getType()) || arrayList.contains(block3)) continue;
                        arrayList.add(block3);
                    }
                }
            }
        }
        return this.breakAll(block, arrayList, player, itemStack, n2);
    }

    public int breakVein(Block block, Player player, ItemStack itemStack, int n) {
        if (block == null) {
            return 0;
        }
        Material material = block.getType();
        if (material.isAir()) {
            return 0;
        }
        Set<Block> set = this.connected(block, material2 -> material2 == material, this.clamp(n));
        return this.breakAll(block, new ArrayList<Block>(set), player, itemStack, this.clamp(n));
    }

    public int breakRadius(Block block, Player player, ItemStack itemStack, int n, int n2) {
        if (block == null) {
            return 0;
        }
        int n3 = Math.max(0, Math.min(5, n));
        int n4 = this.clamp(n2);
        ArrayList<Block> arrayList = new ArrayList<Block>();
        for (int i = -n3; i <= n3; ++i) {
            block1: for (int j = -n3; j <= n3; ++j) {
                for (int k = -n3; k <= n3; ++k) {
                    if (i == 0 && j == 0 && k == 0) continue;
                    arrayList.add(block.getRelative(i, j, k));
                    if (arrayList.size() >= n4) continue block1;
                }
            }
        }
        return this.breakAll(block, arrayList, player, itemStack, n4);
    }

    private Set<Block> connected(Block block, Predicate<Material> predicate, int n) {
        LinkedHashSet<Block> linkedHashSet = new LinkedHashSet<Block>();
        ArrayDeque<Block> arrayDeque = new ArrayDeque<Block>();
        linkedHashSet.add(block);
        arrayDeque.add(block);
        while (!arrayDeque.isEmpty() && linkedHashSet.size() < n) {
            Block block2 = (Block)arrayDeque.poll();
            for (BlockFace blockFace : FACES) {
                Block block3 = block2.getRelative(blockFace);
                if (linkedHashSet.contains(block3) || !predicate.test(block3.getType())) continue;
                linkedHashSet.add(block3);
                if (linkedHashSet.size() >= n) continue;
                arrayDeque.add(block3);
            }
        }
        return linkedHashSet;
    }

    private int breakAll(Block block, List<Block> list, Player player, ItemStack itemStack, int n) {
        int n2 = 0;
        ItemStack itemStack2 = itemStack == null ? new ItemStack(Material.AIR) : itemStack;
        for (Block block2 : list) {
            Material material;
            if (n2 >= n) break;
            if (block2.equals(block) || (material = block2.getType()).isAir() || material == Material.BEDROCK || material == Material.BARRIER) continue;
            block2.breakNaturally(itemStack2);
            ++n2;
        }
        return n2;
    }

    private int clamp(int n) {
        return Math.max(1, Math.min(512, n));
    }
}

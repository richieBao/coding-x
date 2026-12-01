---
title: "Coding-X:Walnut Tree"
description: Bare and leafy walnut trees, reusable Nanite Twigs, and an editable Procedural Vegetation graph for Unreal Engine 5.8 on Windows.
homepage_image: /img/walnut-tree-card.webp
sidebar_position: 1
---

A walnut tree asset pack for **Unreal Engine 5.8 on Windows**, built with UE 5.8.3. Use the bare or leafy tree as supplied, or edit the native Procedural Vegetation graph to change the tree and its foliage.

[View on Fab](https://www.fab.com/listings/ffe423f9-1507-4bc9-8f8e-4b9e80834ff1)

![Bare and leafy walnut trees side by side in Unreal Engine](./img/walnut-tree/overview.jpg)

## What's included

- Bare and leafy tree variants, four reusable Nanite Twig meshes, and an editable native Procedural Vegetation graph.
- An **Interactive Wind Tree** with looping skeletal animation and moving branch collision. Open the **Overview** map and press **Play** to try it. The map also displays the static variants and individual Twigs.
- Six meshes (five static and one skeletal), 34 materials and material instances, 100 textures, and one level.

The bark material uses standard Unreal nodes for pre-skinned local triplanar projection. It also works in native Procedural Vegetation Editor previews and after **Force Regen**.

## Geometry and foliage

The five static meshes contain **352,595 triangles** in total, measured using the built LOD0 for the bare tree and stored Nanite geometry for the Twigs. The bare tree (`SM_Walnut_Bare`) accounts for 136,447 triangles. The leafy assembly places **2,802 Twig instances**, equivalent to 150,816,707 triangles if all instances are expanded.

| Nanite Twig mesh | Triangles per mesh | Placements |
| --- | ---: | ---: |
| `SM_Walnut_LeafyTwig_01` | 50,048 | 749 |
| `SM_Walnut_LeafyTwig_02` | 50,372 | 702 |
| `SM_Walnut_LeafyTwig_03` | 50,284 | 698 |
| `SM_Walnut_LeafyTwig_04` | 65,444 | 653 |

![The four reusable walnut Twig meshes arranged side by side](./img/walnut-tree/nanite-twigs.jpg)

## Unreal Engine setup

1. To edit the graph, enable Unreal Engine's experimental **Procedural Vegetation Editor** plugin and restart the editor.
2. To use the Interactive Wind Tree in another project, enable **Animation Data**, **Control Rig**, and **Animation Compression Library**.
3. After using **Add to Project** in Fab, configure **DirectX 12** with **Shader Model 6**, **Virtual Shadow Maps**, **Lumen**, and **Mesh Distance Fields** to match the Overview map. Enable experimental **Nanite Foliage** if you use a Nanite Foliage assembly.

The four Twig meshes ship with Nanite enabled. Rendering them with Nanite on Windows requires a compatible GPU. [Epic's Nanite documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine)

## Showcase

The Fab listing includes the showcase video and an interactive 3D preview.

![Showcase video still showing three walnut tree variants](./img/walnut-tree/showcase-video.jpg)

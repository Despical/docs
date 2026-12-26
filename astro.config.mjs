// @ts-check
import {defineConfig} from 'astro/config';
import starlight from '@astrojs/starlight';
import canonicalLinks from './scripts/canonical-links.mjs';
import sitemap from '@astrojs/sitemap';
import starlightSidebarTopics from "starlight-sidebar-topics";
import starlightImageZoom from 'starlight-image-zoom'

const googleAnalyticsId = 'G-SGNN9QLBSE';

// https://astro.build/config
export default defineConfig({
    site: 'https://docs.despical.dev',
    base: '/',
    redirects: {
        "/oitc": "/one-in-the-chamber/",
        "/portbridge": "/port-bridge/",
        "/portbridge/commands": "/port-bridge/commands/",
        "/portbridge/compatibility": "/port-bridge/compatibility/",
        "/portbridge/configuration/config": "/port-bridge/configuration/config/",
        "/portbridge/configuration/messages": "/port-bridge/configuration/messages/",
        "/portbridge/developers": "/port-bridge/developers/",
        "/portbridge/getting-started": "/port-bridge/getting-started/",
        "/portbridge/permissions": "/port-bridge/permissions/",
        "/portbridge/troubleshooting": "/port-bridge/troubleshooting/",
        "/portbridge/tunnels-and-relays": "/port-bridge/tunnels-and-relays/",
        "/easter-eggs/creating-new-eggs": "/easter-eggs/creating-hunts/",
        "/easter-eggs/commands/admin": "/easter-eggs/commands/",
        "/easter-eggs/configuration": "/easter-eggs/configuration/config/",
        "/easter-eggs/configuration/mysql": "/easter-eggs/storage/",
        "/easter-eggs/configuration/other-files": "/easter-eggs/configuration/menus/",
        "/easter-eggs/placeholders/general": "/easter-eggs/placeholders/",
        "/easter-eggs/placeholders/leaderboard": "/easter-eggs/placeholders/",
        "/easter-eggs/api": "/easter-eggs/api/getting-started/",
        "/easter-eggs/api/easter-eggs-api": "/easter-eggs/api/getting-started/",
        "/easter-eggs/api/player-events/found-new-egg-event": "/easter-eggs/api/events/",
        "/easter-eggs/api/easter-egg-events/easter-egg-place-event": "/easter-eggs/api/events/",
    },
    build: {
        inlineStylesheets: "always",
    },
    integrations: [
        sitemap(),
        canonicalLinks(),
        starlight({
            title: 'Despical Docs',
            favicon: '/favicon.svg',
            description: "Official documentation for Despical's Minecraft plugins, developer tools, frameworks, setup guides, API references, and operational notes.",
            social: [
                {icon: 'external', label: 'frameui:Studio', href: 'https://frameui.despical.dev/'},
                {icon: 'external', label: 'frameui:Hub', href: 'https://hub.despical.dev/plugins/frameui'},
                {icon: 'external', label: 'frameui:SpigotMC', href: 'https://www.spigotmc.org/resources/frameui.140228/'},
                {icon: 'external', label: 'frameui-studio:Open Studio', href: 'https://frameui.despical.dev/'},
                {icon: 'github', label: 'frameui-studio:GitHub', href: 'https://github.com/Despical/FrameUIStudio'},
                {icon: 'github', label: 'home:GitHub', href: 'https://github.com/Despical'},
                {icon: 'seti:java', label: 'home:Javadoc', href: 'https://javadoc.despical.dev/'},
                {icon: 'discord', label: 'home:Discord', href: 'https://discord.gg/uXVU8jmtpU'},
                {icon: 'patreon', label: 'home:Patreon', href: 'https://patreon.com/despical'},
                {
                    icon: "external",
                    label: "port-bridge:Hub",
                    href: "https://hub.despical.dev/plugins/port-bridge",
                },
                {
                    icon: "external",
                    label: "port-bridge:SpigotMC",
                    href: "https://www.spigotmc.org/resources/port-bridge-local-server-tunnels.139616/",
                },
                {
                    icon: "github",
                    label: "rvpanel:GitHub",
                    href: "https://github.com/Despical/RVPanel",
                },
                {
                    icon: "external",
                    label: "rvpanel:Nexus Mods",
                    href: "https://www.nexusmods.com/rvthereyet/mods/100",
                },
                {
                    icon: "github",
                    label: "maze-engine:GitHub",
                    href: "https://github.com/Despical/MazeEngine",
                },
                {
                    icon: "seti:java",
                    label: "maze-engine:Javadoc",
                    href: "https://javadoc.despical.dev/maze-engine/",
                },
                {
                    icon: "external",
                    label: "maze-engine:Hub",
                    href: "https://hub.despical.dev/plugins/maze-engine",
                },
                {
                    icon: "external",
                    label: "maze-engine:SpigotMC",
                    href: "https://www.spigotmc.org/resources/maze-engine-30-themes-private-previews-route-guides.139500/",
                },
                {
                    icon: "external",
                    label: "maze-engine:BuiltByBit",
                    href: "https://builtbybit.com/resources/maze-engine-themed-maze-generator.130660/",
                },
                {
                    icon: "external",
                    label: "maze-engine:Modrinth",
                    href: "https://modrinth.com/plugin/maze-engine",
                },
                {
                    icon: "external",
                    label: "advanced-parkour:Hub",
                    href: "https://hub.despical.dev/plugins/advanced-parkour",
                },
                {
                    icon: "external",
                    label: "advanced-parkour:SpigotMC",
                    href: "https://www.spigotmc.org/resources/advanced-parkour.133887/",
                },
                {
                    icon: "external",
                    label: "advanced-parkour:BuiltByBit",
                    href: "https://builtbybit.com/resources/advanced-parkour.101133/",
                },
                {
                    icon: "external",
                    label: "carousel:Hub",
                    href: "https://hub.despical.dev/plugins/carousel",
                },
                {
                    icon: "external",
                    label: "carousel:SpigotMC",
                    href: "https://www.spigotmc.org/resources/carousel.116224/",
                },
                {
                    icon: "external",
                    label: "carousel:BuiltByBit",
                    href: "https://builtbybit.com/resources/carousel.50204/",
                },
                {
                    icon: "github",
                    label: "command-framework:Github",
                    href: "https://github.com/Despical/CommandFramework",
                },
                {
                    icon: "seti:java",
                    label: "command-framework:Javadoc",
                    href: "https://javadoc.despical.dev/command-framework/"
                },
                {
                    icon: "external",
                    label: "command-framework:Hub",
                    href: "https://hub.despical.dev/plugins/command-framework",
                },
                {
                    icon: "external",
                    label: "command-framework:SpigotMC",
                    href: "https://spigotmc.org/resources/89933/",
                },
                {
                    icon: "external",
                    label: "easter-eggs:Hub",
                    href: "https://hub.despical.dev/plugins/easter-eggs",
                },
                {
                    icon: "external",
                    label: "easter-eggs:SpigotMC",
                    href: "https://www.spigotmc.org/resources/eastereggs.116086/",
                },
                {
                    icon: "external",
                    label: "easter-eggs:BuiltByBit",
                    href: "https://builtbybit.com/resources/easter-eggs.50201/",
                },
                {
                    icon: "external",
                    label: "eat-everything:Hub",
                    href: "https://hub.despical.dev/plugins/eat-everything",
                },
                {
                    icon: "external",
                    label: "eat-everything:SpigotMC",
                    href: "https://www.spigotmc.org/resources/eat-everything.116884/",
                },
                {
                    icon: "external",
                    label: "eat-everything:BuiltByBit",
                    href: "https://builtbybit.com/resources/eat-everything.50202/",
                },
                {
                    icon: "github",
                    label: "spigot-webhook:GitHub",
                    href: "https://github.com/Despical/SpigotSalesWebhook",
                },
                {
                    icon: "github",
                    label: "particle-text:GitHub",
                    href: "https://github.com/Despical/ParticleText",
                },
                {
                    icon: "seti:java",
                    label: "particle-text:Javadoc",
                    href: "https://javadoc.despical.dev/particle-text/",
                },
                {
                    icon: "external",
                    label: "particle-text:Hub",
                    href: "https://hub.despical.dev/plugins/particle-text",
                },
                {
                    icon: "external",
                    label: "particle-text:SpigotMC",
                    href: "https://www.spigotmc.org/resources/particle-text.110996/",
                },
                {
                    icon: "external",
                    label: "particle-text:BuiltByBit",
                    href: "https://builtbybit.com/resources/particle-text.50324/",
                },
                {
                    icon: "external",
                    label: "particle-text:Modrinth",
                    href: "https://modrinth.com/plugin/particle-text",
                },
                {
                    icon: "github",
                    label: "one-in-the-chamber:GitHub",
                    href: "https://github.com/Despical/OITC",
                },
                {
                    icon: "seti:java",
                    label: "one-in-the-chamber:Javadoc",
                    href: "https://javadoc.despical.dev/one-in-the-chamber/",
                },
                {
                    icon: "external",
                    label: "one-in-the-chamber:SpigotMC",
                    href: "https://www.spigotmc.org/resources/81185/",
                },
                {
                    icon: "github",
                    label: "tnt-run:GitHub",
                    href: "https://github.com/Despical/TNTRun",
                },
                {
                    icon: "seti:java",
                    label: "tnt-run:Javadoc",
                    href: "https://javadoc.despical.dev/tnt-run/",
                },
                {
                    icon: "external",
                    label: "tnt-run:Hub",
                    href: "https://hub.despical.dev/plugins/tnt-run",
                },
                {
                    icon: "external",
                    label: "tnt-run:SpigotMC",
                    href: "https://www.spigotmc.org/resources/tnt-run.83196/",
                },
                {
                    icon: "external",
                    label: "tnt-run:BuiltByBit",
                    href: "https://builtbybit.com/resources/tnt-run.116706/",
                },
                {
                    icon: "external",
                    label: "tnt-run:Modrinth",
                    href: "https://modrinth.com/plugin/tnt-run-minigame",
                },
                {
                    icon: "github",
                    label: "pixel-painter:GitHub",
                    href: "https://github.com/Despical/PixelPainter",
                },
                {
                    icon: "seti:java",
                    label: "pixel-painter:Javadoc",
                    href: "https://javadoc.despical.dev/pixel-painter/",
                },
                {
                    icon: "external",
                    label: "pixel-painter:Hub",
                    href: "https://hub.despical.dev/plugins/pixel-painter",
                },
                {
                    icon: "external",
                    label: "pixel-painter:SpigotMC",
                    href: "https://www.spigotmc.org/resources/pixel-painter-1-8-1-21-11.104770/",
                },
                {
                    icon: "external",
                    label: "pixel-painter:BuiltByBit",
                    href: "https://builtbybit.com/resources/pixel-painter.50284/",
                },
                {
                    icon: "github",
                    label: "kotl:GitHub",
                    href: "https://github.com/Despical/KOTL",
                },
                {
                    icon: "seti:java",
                    label: "kotl:Javadoc",
                    href: "https://javadoc.despical.dev/kotl/",
                },
                {
                    icon: "external",
                    label: "kotl:Hub",
                    href: "https://hub.despical.dev/plugins/king-of-the-ladder",
                },
                {
                    icon: "external",
                    label: "kotl:SpigotMC",
                    href: "https://www.spigotmc.org/resources/king-of-the-ladder.80686/",
                },
                {
                    icon: "external",
                    label: "kotl:BuiltByBit",
                    href: "https://builtbybit.com/resources/king-of-the-ladder.51128/",
                },
                {
                    icon: "external",
                    label: "kotl:Modrinth",
                    href: "https://modrinth.com/plugin/kotl",
                },
                {
                    icon: "external",
                    label: "item-upgrader:Hub",
                    href: "https://hub.despical.dev/plugins/item-upgrader",
                },
                {
                    icon: "external",
                    label: "item-upgrader:SpigotMC",
                    href: "https://www.spigotmc.org/resources/116575/",
                },
                {
                    icon: "external",
                    label: "item-upgrader:BuiltByBit",
                    href: "https://builtbybit.com/resources/item-upgrader-oraxen-itemsadder.50263/",
                },
                {
                    icon: "external",
                    label: "santa-says:Hub",
                    href: "https://hub.despical.dev/plugins/santa-says",
                },
                {
                    icon: "external",
                    label: "santa-says:SpigotMC",
                    href: "https://www.spigotmc.org/resources/santa-says.132658/",
                },
                {
                    icon: "external",
                    label: "santa-says:BuiltByBit",
                    href: "https://builtbybit.com/resources/santa-says-christmas-minigame.94410/",
                },
                {
                    icon: "external",
                    label: "the-snake:Hub",
                    href: "https://hub.despical.dev/plugins/the-snake",
                },
                {
                    icon: "external",
                    label: "the-snake:SpigotMC",
                    href: "https://www.spigotmc.org/resources/the-snake.120508/",
                },
                {
                    icon: "external",
                    label: "tnt-tag:Hub",
                    href: "https://hub.despical.dev/plugins/tnt-tag",
                },
                {
                    icon: "external",
                    label: "tnt-tag:SpigotMC",
                    href: "https://www.spigotmc.org/resources/117862/",
                },
                {
                    icon: "external",
                    label: "tnt-tag:BuiltByBit",
                    href: "https://builtbybit.com/resources/tnt-tag.50271/",
                },
                {
                    icon: "external",
                    label: "warden-party:Hub",
                    href: "https://hub.despical.dev/plugins/warden-party",
                },
                {
                    icon: "external",
                    label: "warden-party:SpigotMC",
                    href: "https://www.spigotmc.org/resources/warden-party.117447/",
                },
                {
                    icon: "external",
                    label: "warden-party:BuiltByBit",
                    href: "https://builtbybit.com/resources/warden-party.50166/",
                },
                {
                    icon: "github",
                    label: "whack-me:GitHub",
                    href: "https://github.com/Despical/WhackMe",
                },
                {
                    icon: "seti:java",
                    label: "whack-me:Javadoc",
                    href: "https://javadoc.despical.dev/whack-me/",
                },
                {
                    icon: "external",
                    label: "whack-me:Hub",
                    href: "https://hub.despical.dev/plugins/whack-me",
                },
                {
                    icon: "external",
                    label: "whack-me:SpigotMC",
                    href: "https://www.spigotmc.org/resources/whack-me.104912/",
                },
                {
                    icon: "external",
                    label: "whack-me:BuiltByBit",
                    href: "https://builtbybit.com/resources/whack-me.50294/",
                },
                {
                    icon: "external",
                    label: "whack-me:Modrinth",
                    href: "https://modrinth.com/plugin/whack-me",
                },
                {
                    icon: "external",
                    label: "marketplace:SpigotMC",
                    href: "https://www.spigotmc.org/resources/authors/despical.615094/",
                },
                {
                    icon: "external",
                    label: "marketplace:BuiltByBit",
                    href: "https://builtbybit.com/creators/despical.257098/",
                },
            ],
            lastUpdated: true,
            editLink: {
                baseUrl: "https://github.com/Despical/docs/edit/main/",
            },
            logo: {
                src: "/src/assets/despical-light.png"
            },
            customCss: [
                "@fontsource/poppins/400.css",
                "@fontsource/jetbrains-mono/400.css",
                "@fontsource/jetbrains-mono/600.css",
                "./src/styles/custom.css",
            ],
            components: {
                Head: "./src/components/overrides/Head.astro",
                Header: "./src/components/overrides/Header.astro",
                SiteTitle: "./src/components/overrides/SiteTitle.astro",
                PageFrame: "./src/components/overrides/PageFrame.astro",
                MarkdownContent: "./src/components/overrides/MarkdownContent.astro",
                Footer: "./src/components/overrides/Footer.astro",
                LastUpdated: "./src/components/overrides/LastUpdated.astro",
                SocialIcons: "./src/components/overrides/SocialIcons.astro",
                Sidebar: "@astrojs/starlight/components/Sidebar.astro",
            },
            plugins: [
                starlightImageZoom(),
                starlightSidebarTopics([
                    {
                        label: "Easter Eggs",
                        id: "easter-eggs",
                        link: "/easter-eggs/",
                        icon: "easter-eggs",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/easter-eggs/getting-started/"},
                                    {label: "Core Concepts", link: "/easter-eggs/concepts/"},
                                    {label: "Placing Eggs", link: "/easter-eggs/creating-hunts/"},
                                    {label: "Video Gallery", link: "/easter-eggs/gallery/"},
                                ],
                            },
                            {
                                label: "Hunts and Players",
                                items: [
                                    {label: "Hunt Rules", link: "/easter-eggs/hunt-rules/"},
                                    {label: "Hints and Preferences", link: "/easter-eggs/hints-and-preferences/"},
                                    {label: "Menus and Editor", link: "/easter-eggs/menus/"},
                                    {label: "Rewards", link: "/easter-eggs/rewards/"},
                                ],
                            },
                            {
                                label: "Administration",
                                items: [
                                    {label: "Commands", link: "/easter-eggs/commands/"},
                                    {label: "Permissions", link: "/easter-eggs/permissions/"},
                                    {label: "Storage", link: "/easter-eggs/storage/"},
                                    {label: "Operations and Recovery", link: "/easter-eggs/operations/"},
                                    {label: "Migrating Legacy Data", link: "/easter-eggs/migration/"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/easter-eggs/configuration/config/"},
                                    {label: "Hunt Files", link: "/easter-eggs/configuration/hunts/"},
                                    {label: "Template Files", link: "/easter-eggs/configuration/templates/"},
                                    {label: "Particle Presets", link: "/easter-eggs/configuration/particles/"},
                                    {label: "rewards.yml", link: "/easter-eggs/configuration/rewards/"},
                                    {label: "menus.yml", link: "/easter-eggs/configuration/menus/"},
                                    {label: "messages.yml", link: "/easter-eggs/configuration/messages/"},
                                    {label: "PlaceholderAPI", link: "/easter-eggs/placeholders/"},
                                ],
                            },
                            {
                                label: "Developer API",
                                items: [
                                    {label: "Getting Started", link: "/easter-eggs/api/getting-started/"},
                                    {label: "Events", link: "/easter-eggs/api/events/"},
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "Troubleshooting", link: "/easter-eggs/misc/faq/"},
                                    {label: "Texture Reference", link: "/easter-eggs/asset-credits/"},
                                    {label: "Source Access", link: "/source-access/"},
                                ],
                            },
                        ],
                    },
                    {
                        label: "Carousel",
                        link: "/carousel/",
                        icon: "carousel",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/carousel/getting-started",
                                    },
                                    {
                                        label: "Creating Carousels",
                                        link: "/carousel/creating-carousels",
                                    },
                                ],
                            },
                            {
                                label: "Mechanics",
                                items: [
                                    {
                                        label: "Carousel Behavior",
                                        link: "/carousel/mechanics/carousel-behavior",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Admin Commands",
                                        link: "/carousel/commands/admin"
                                    }
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/carousel/configuration/config"
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/carousel/configuration/messages"
                                    },
                                    {
                                        label: "Other Files",
                                        link: "/carousel/configuration/other-files"
                                    },
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {
                                        label: "Carousel API",
                                        link: "/carousel/api/carousel-api",
                                    },
                                    {
                                        label: "Carousel Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "CarouselMountEvent",
                                                link: "/carousel/api/carousel-events/carousel-mount-event"
                                            },
                                            {
                                                label: "CarouselDismountEvent",
                                                link: "/carousel/api/carousel-events/carousel-dismount-event"
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/carousel/misc/faq",
                                    },
                                    {
                                        label: "Source Access",
                                        link: "/source-access",
                                    },
                                ],
                            },
                        ]
                    },
                    {
                        label: "Santa Says",
                        link: "/santa-says/",
                        icon: "santa-says",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/santa-says/getting-started",
                                    },
                                    {
                                        label: "Gameplay Overview",
                                        link: "/santa-says/gameplay",
                                    },
                                    {
                                        label: "Arena Setup",
                                        link: "/santa-says/arena-setup",
                                    },
                                ],
                            },

                            {
                                label: "Tasks",
                                items: [
                                    {
                                        label: "Participation Tasks",
                                        link: "/santa-says/tasks/participation",
                                    },
                                    {
                                        label: "Placement Tasks",
                                        link: "/santa-says/tasks/placement",
                                    },
                                ],
                            },

                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Player Commands",
                                        link: "/santa-says/commands/player",
                                    },
                                    {
                                        label: "Arena Commands",
                                        link: "/santa-says/commands/arena",
                                    },
                                    {
                                        label: "Admin Commands",
                                        link: "/santa-says/commands/admin",
                                    },
                                    {
                                        label: "Debug Commands",
                                        link: "/santa-says/commands/debug",
                                    },
                                ],
                            },

                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/santa-says/configuration/config"
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/santa-says/configuration/messages"
                                    },
                                    {
                                        label: "signs.yml",
                                        link: "/santa-says/configuration/signs"
                                    },
                                    {
                                        label: "scoreboard.yml",
                                        link: "/santa-says/configuration/scoreboard"
                                    },
                                    {
                                        label: "bossbar.yml",
                                        link: "/santa-says/configuration/bossbar"
                                    },
                                    {
                                        label: "items.yml",
                                        link: "/santa-says/configuration/items"
                                    },
                                    {
                                        label: "GUI Menus",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "stats-menu.yml",
                                                link: "/santa-says/configuration/menu/stats"
                                            },
                                            {
                                                label: "setup-menu.yml",
                                                link: "/santa-says/configuration/menu/setup"
                                            },
                                        ]
                                    },
                                    {
                                        label: "mysql.yml",
                                        link: "/santa-says/configuration/mysql"
                                    },
                                    {
                                        label: "Other Files",
                                        link: "/santa-says/configuration/other-files"
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "Sprites & Icons",
                                        link: "/santa-says/features/sprites",
                                    },
                                    {
                                        label: "Smart Recovery",
                                        link: "/santa-says/features/crash-recovery",
                                    },
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {
                                        label: "General Placeholders",
                                        link: "/santa-says/placeholders/general",
                                    },
                                    {
                                        label: "Leaderboard Placeholders",
                                        link: "/santa-says/placeholders/leaderboard",
                                    },
                                ],
                            },
                            {
                                label: "Music",
                                items: [
                                    {
                                        label: "NoteBlockAPI",
                                        link: "/santa-says/music/note-block-api",
                                    },
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {
                                        label: "Santa Says API", link: "/santa-says/api/santa-says-api",
                                    },
                                    {
                                        label: "Player Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "PlayerEvent",
                                                link: "/santa-says/api/player-events/player-event"
                                            },
                                            {
                                                label: "PlayerJoinAttemptEvent",
                                                link: "/santa-says/api/player-events/player-join-attempt-event"
                                            },
                                            {
                                                label: "PlayerLeaveGameEvent",
                                                link: "/santa-says/api/player-events/player-leave-game-event"
                                            },
                                            {
                                                label: "PlayerStatisticChangeEvent",
                                                link: "/santa-says/api/player-events/player-statistic-change-event"
                                            },
                                        ],
                                    },
                                    {
                                        label: "Game Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "GameEvent",
                                                link: "/santa-says/api/game-events/game-event"
                                            },
                                            {
                                                label: "GameStartEvent",
                                                link: "/santa-says/api/game-events/game-start-event"
                                            },
                                            {
                                                label: "GameEndEvent",
                                                link: "/santa-says/api/game-events/game-end-event"
                                            },
                                            {
                                                label: "GameStopEvent",
                                                link: "/santa-says/api/game-events/game-stop-event"
                                            },
                                            {
                                                label: "GameStateChangeEvent",
                                                link: "/santa-says/api/game-events/game-state-change-event"
                                            },
                                        ],
                                    },
                                    {
                                        label: "Round Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "RoundEvent",
                                                link: "/santa-says/api/round-events/round-event"
                                            },
                                            {
                                                label: "RoundStartEvent",
                                                link: "/santa-says/api/round-events/round-start-event"
                                            },
                                            {
                                                label: "RoundEndEvent",
                                                link: "/santa-says/api/round-events/round-end-event"
                                            },
                                        ],
                                    },
                                    {
                                        label: "Task Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "TaskEvent",
                                                link: "/santa-says/api/task-events/task-event"
                                            },
                                            {
                                                label: "TaskStartEvent",
                                                link: "/santa-says/api/task-events/task-start-event"
                                            },
                                            {
                                                label: "TaskEndEvent",
                                                link: "/santa-says/api/task-events/task-end-event"
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/santa-says/misc/faq",
                                    },
                                    {
                                        label: "Source Access",
                                        link: "/source-access",
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Advanced Parkour",
                        link: "/advanced-parkour/",
                        icon: "advanced-parkour",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/advanced-parkour/getting-started",
                                    },
                                    {
                                        label: "Gameplay Overview",
                                        link: "/advanced-parkour/gameplay",
                                    },
                                    {
                                        label: "Arena Setup",
                                        link: "/advanced-parkour/arena-setup",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Player Commands",
                                        link: "/advanced-parkour/commands/player",
                                    },
                                    {
                                        label: "Arena Commands",
                                        link: "/advanced-parkour/commands/arena",
                                    },
                                    {
                                        label: "Admin Commands",
                                        link: "/advanced-parkour/commands/admin",
                                    },
                                    {
                                        label: "Debug Commands",
                                        link: "/advanced-parkour/commands/debug",
                                    },
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/advanced-parkour/configuration/config",
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/advanced-parkour/configuration/messages",
                                    },
                                    {
                                        label: "scoreboard.yml",
                                        link: "/advanced-parkour/configuration/scoreboard",
                                    },
                                    {
                                        label: "bossbar.yml",
                                        link: "/advanced-parkour/configuration/bossbar",
                                    },
                                    {
                                        label: "items.yml",
                                        link: "/advanced-parkour/configuration/items",
                                    },
                                    {
                                        label: "GUI Menus",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "setup-menu.yml",
                                                link: "/advanced-parkour/configuration/menu/setup",
                                            },
                                            {
                                                label: "stats-menu.yml",
                                                link: "/advanced-parkour/configuration/menu/stats",
                                            },
                                        ],
                                    },
                                    {
                                        label: "mysql.yml",
                                        link: "/advanced-parkour/configuration/mysql",
                                    },
                                    {
                                        label: "Other Files",
                                        link: "/advanced-parkour/configuration/other-files",
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "Checkpoint System",
                                        link: "/advanced-parkour/features/checkpoints",
                                    },
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {
                                        label: "General Placeholders",
                                        link: "/advanced-parkour/placeholders/general",
                                    },
                                    {
                                        label: "Leaderboard Placeholders",
                                        link: "/advanced-parkour/placeholders/leaderboard",
                                    },
                                ],
                            },
                            {
                                label: "Music",
                                items: [
                                    {
                                        label: "NoteBlockAPI",
                                        link: "/advanced-parkour/music/note-block-api",
                                    },
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {
                                        label: "Advanced Parkour API",
                                        link: "/advanced-parkour/api/advanced-parkour-api",
                                    },
                                    {
                                        label: "Player Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "PlayerEvent",
                                                link: "/advanced-parkour/api/player-events/player-event",
                                            },
                                            {
                                                label: "PlayerJoinParkourEvent",
                                                link: "/advanced-parkour/api/player-events/player-join-parkour-event",
                                            },
                                            {
                                                label: "PlayerLeaveParkourEvent",
                                                link: "/advanced-parkour/api/player-events/player-leave-parkour-event",
                                            },
                                            {
                                                label: "PlayerCheckpointReachEvent",
                                                link: "/advanced-parkour/api/player-events/player-checkpoint-reach-event",
                                            },
                                            {
                                                label: "PlayerStatisticChangeEvent",
                                                link: "/advanced-parkour/api/player-events/player-statistic-change-event",
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/advanced-parkour/misc/faq",
                                    },
                                    {
                                        label: "Source Access",
                                        link: "/source-access",
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Whack Me",
                        id: "whack-me",
                        link: "/whack-me/",
                        icon: "whack-me",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/whack-me/getting-started"},
                                    {label: "Gameplay Overview", link: "/whack-me/gameplay"},
                                    {label: "Arena Setup", link: "/whack-me/arena-setup"},
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {label: "Player Commands", link: "/whack-me/commands/player"},
                                    {label: "Arena Commands", link: "/whack-me/commands/arena"},
                                    {label: "Admin Commands", link: "/whack-me/commands/admin"},
                                    {label: "Debug Commands", link: "/whack-me/commands/debug"},
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {label: "config.yml", link: "/whack-me/configuration/config"},
                                    {label: "messages.yml", link: "/whack-me/configuration/messages"},
                                    {label: "scoreboard.yml", link: "/whack-me/configuration/scoreboard"},
                                    {label: "bossbar.yml", link: "/whack-me/configuration/bossbar"},
                                    {label: "signs.yml", link: "/whack-me/configuration/signs"},
                                    {label: "sounds.yml", link: "/whack-me/configuration/sounds"},
                                    {label: "rewards.yml", link: "/whack-me/configuration/rewards"},
                                    {label: "mysql.yml", link: "/whack-me/configuration/mysql"},
                                    {
                                        label: "GUI Menus",
                                        collapsed: true,
                                        items: [
                                            {label: "setup-menu.yml", link: "/whack-me/configuration/menu/setup"},
                                            {label: "stats-menu.yml", link: "/whack-me/configuration/menu/stats"},
                                        ],
                                    },
                                    {label: "Other Files", link: "/whack-me/configuration/other-files"},
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {label: "Point Blocks", link: "/whack-me/features/point-blocks"},
                                    {label: "Statistics & Records", link: "/whack-me/features/statistics-and-records"},
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {label: "General Placeholders", link: "/whack-me/placeholders/general"},
                                    {label: "Leaderboard Placeholders", link: "/whack-me/placeholders/leaderboard"},
                                ],
                            },
                            {
                                label: "Music",
                                items: [
                                    {label: "NoteBlockAPI", link: "/whack-me/music/note-block-api"},
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {label: "Whack Me API", link: "/whack-me/api/whack-me-api"},
                                    {
                                        label: "Game Events",
                                        collapsed: true,
                                        items: [
                                            {label: "GameEvent", link: "/whack-me/api/game-events/game-event"},
                                            {label: "GameStartEvent", link: "/whack-me/api/game-events/game-start-event"},
                                            {label: "GameEndEvent", link: "/whack-me/api/game-events/game-end-event"},
                                            {label: "GameStopEvent", link: "/whack-me/api/game-events/game-stop-event"},
                                            {label: "GameStateChangeEvent", link: "/whack-me/api/game-events/game-state-change-event"},
                                        ],
                                    },
                                    {
                                        label: "Player Events",
                                        collapsed: true,
                                        items: [
                                            {label: "PlayerEvent", link: "/whack-me/api/player-events/player-event"},
                                            {label: "PlayerJoinAttemptEvent", link: "/whack-me/api/player-events/player-join-attempt-event"},
                                            {label: "PlayerLeaveGameEvent", link: "/whack-me/api/player-events/player-leave-game-event"},
                                            {label: "PlayerStatisticChangeEvent", link: "/whack-me/api/player-events/player-statistic-change-event"},
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "FAQ", link: "/whack-me/misc/faq"},
                                    {
                                        label: "Javadocs",
                                        link: "https://javadoc.despical.dev/whack-me/",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                    {
                                        label: "Source Code",
                                        link: "https://github.com/Despical/WhackMe",
                                        attrs: {target: "_blank"},
                                    },
                                    {
                                        label: "Create an Issue",
                                        link: "https://github.com/Despical/WhackMe/issues/new/choose",
                                        attrs: {target: "_blank"},
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Item Upgrader",
                        id: "item-upgrader",
                        link: "/item-upgrader/",
                        icon: "item-upgrader",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/item-upgrader/getting-started"},
                                    {label: "Upgrade Flow", link: "/item-upgrader/upgrade-flow"},
                                    {label: "Creating Upgrades", link: "/item-upgrader/creating-upgrades"},
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {label: "Player Commands", link: "/item-upgrader/commands/player"},
                                    {label: "Admin Commands", link: "/item-upgrader/commands/admin"},
                                    {label: "Debug Commands", link: "/item-upgrader/commands/debug"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/item-upgrader/configuration/config"},
                                    {label: "messages.yml", link: "/item-upgrader/configuration/messages"},
                                    {label: "upgrades.yml", link: "/item-upgrader/configuration/upgrades"},
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {label: "Chances and Economy", link: "/item-upgrader/features/chances-and-economy"},
                                    {label: "Required Items", link: "/item-upgrader/features/required-items"},
                                    {label: "Enchantments and Metadata", link: "/item-upgrader/features/enchantments-and-metadata"},
                                    {label: "Custom Items", link: "/item-upgrader/features/custom-items"},
                                    {label: "Chained Upgrades", link: "/item-upgrader/features/chained-upgrades"},
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "FAQ", link: "/item-upgrader/misc/faq"},
                                    {label: "Source Access", link: "/source-access"},
                                ],
                            },
                        ],
                    },
                    {
                        label: "The Snake",
                        id: "the-snake",
                        link: "/the-snake/",
                        icon: "the-snake",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/the-snake/getting-started"},
                                    {label: "Gameplay Overview", link: "/the-snake/gameplay"},
                                    {label: "Arena Setup", link: "/the-snake/arena-setup"},
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {label: "Player Commands", link: "/the-snake/commands/player"},
                                    {label: "Arena Commands", link: "/the-snake/commands/arena"},
                                    {label: "Admin Commands", link: "/the-snake/commands/admin"},
                                    {label: "Debug Commands", link: "/the-snake/commands/debug"},
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {label: "config.yml", link: "/the-snake/configuration/config"},
                                    {label: "messages.yml", link: "/the-snake/configuration/messages"},
                                    {label: "sounds.yml", link: "/the-snake/configuration/sounds"},
                                    {label: "rewards.yml", link: "/the-snake/configuration/rewards"},
                                    {label: "mysql.yml", link: "/the-snake/configuration/mysql"},
                                    {label: "arenas.yml", link: "/the-snake/configuration/arena"},
                                    {label: "Other Files", link: "/the-snake/configuration/other-files"},
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {label: "Controls and Movement", link: "/the-snake/features/controls-and-movement"},
                                    {label: "Arena Options", link: "/the-snake/features/arena-options"},
                                    {label: "Statistics and Leaderboards", link: "/the-snake/features/statistics-and-leaderboards"},
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {label: "General Placeholders", link: "/the-snake/placeholders/general"},
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {label: "The Snake API", link: "/the-snake/api/the-snake-api"},
                                    {
                                        label: "Events",
                                        collapsed: true,
                                        items: [
                                            {label: "SnakeEvent", link: "/the-snake/api/events/snake-event"},
                                            {label: "GameStartEvent", link: "/the-snake/api/events/game-start-event"},
                                            {label: "GameEndEvent", link: "/the-snake/api/events/game-end-event"},
                                            {label: "GameStateChangeEvent", link: "/the-snake/api/events/game-state-change-event"},
                                            {label: "KeyPressedEvent", link: "/the-snake/api/events/key-pressed-event"},
                                            {label: "NewScoreEvent", link: "/the-snake/api/events/new-score-event"},
                                            {label: "PlayerStatisticChangeEvent", link: "/the-snake/api/events/player-statistic-change-event"},
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "FAQ", link: "/the-snake/misc/faq"},
                                    {label: "Source Access", link: "/source-access"},
                                ],
                            },
                        ],
                    },
                    {
                        label: "TNT Tag",
                        id: "tnt-tag",
                        link: "/tnt-tag/",
                        icon: "tnt-tag",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/tnt-tag/getting-started"},
                                    {label: "Gameplay Overview", link: "/tnt-tag/gameplay"},
                                    {label: "Arena Setup", link: "/tnt-tag/arena-setup"},
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {label: "Player Commands", link: "/tnt-tag/commands/player"},
                                    {label: "Arena Commands", link: "/tnt-tag/commands/arena"},
                                    {label: "Admin Commands", link: "/tnt-tag/commands/admin"},
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {label: "config.yml", link: "/tnt-tag/configuration/config"},
                                    {label: "messages.yml", link: "/tnt-tag/configuration/messages"},
                                    {label: "items.yml", link: "/tnt-tag/configuration/items"},
                                    {label: "power-ups.yml", link: "/tnt-tag/configuration/power-ups"},
                                    {label: "rewards.yml", link: "/tnt-tag/configuration/rewards"},
                                    {label: "mysql.yml", link: "/tnt-tag/configuration/mysql"},
                                    {label: "bungee.yml", link: "/tnt-tag/configuration/bungee"},
                                    {label: "arena.yml", link: "/tnt-tag/configuration/arena"},
                                    {label: "Other Files", link: "/tnt-tag/configuration/other-files"},
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {label: "Tagging and Rounds", link: "/tnt-tag/features/tagging-and-rounds"},
                                    {label: "Deathmatch", link: "/tnt-tag/features/deathmatch"},
                                    {label: "Spectator Mode", link: "/tnt-tag/features/spectator-mode"},
                                    {label: "Power-Ups", link: "/tnt-tag/features/power-ups"},
                                    {label: "Join Signs", link: "/tnt-tag/features/signs"},
                                    {label: "Statistics and Leaderboards", link: "/tnt-tag/features/statistics-and-leaderboards"},
                                    {label: "Bungee Mode", link: "/tnt-tag/features/bungee-mode"},
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {label: "General Placeholders", link: "/tnt-tag/placeholders/general"},
                                    {label: "Leaderboard Placeholders", link: "/tnt-tag/placeholders/leaderboard"},
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {label: "TNT Tag API", link: "/tnt-tag/api/tnt-tag-api"},
                                    {
                                        label: "Events",
                                        collapsed: true,
                                        items: [
                                            {label: "TNTTagEvent", link: "/tnt-tag/api/events/tnt-tag-event"},
                                            {label: "GameStartEvent", link: "/tnt-tag/api/events/game-start-event"},
                                            {label: "GameStateChangeEvent", link: "/tnt-tag/api/events/game-state-change-event"},
                                            {label: "GameStopEvent", link: "/tnt-tag/api/events/game-stop-event"},
                                            {label: "JoinAttemptEvent", link: "/tnt-tag/api/events/join-attempt-event"},
                                            {label: "LeaveAttemptEvent", link: "/tnt-tag/api/events/leave-attempt-event"},
                                            {label: "RoundStartEvent", link: "/tnt-tag/api/events/round-start-event"},
                                            {label: "PlayerEliminatedEvent", link: "/tnt-tag/api/events/player-eliminated-event"},
                                            {label: "StatisticChangeEvent", link: "/tnt-tag/api/events/statistic-change-event"},
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "FAQ", link: "/tnt-tag/misc/faq"},
                                    {label: "Source Access", link: "/source-access"},
                                ],
                            },
                        ],
                    },
                    {
                        label: "FrameUI",
                        id: "frameui",
                        link: "/frameui/",
                        icon: "frameui",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/frameui/getting-started/"},
                                    {label: "Effect Gallery", link: "/frameui/effects/"},
                                    {label: "Automatic Playback", link: "/frameui/automatic-playback/"},
                                ],
                            },
                            {
                                label: "Reference",
                                items: [
                                    {label: "Commands and Permissions", link: "/frameui/commands/"},
                                    {label: "Filters and Selection", link: "/frameui/filters/"},
                                    {label: "Plugin Integrations", link: "/frameui/integrations/"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/frameui/configuration/config/"},
                                    {label: "Effect Files", link: "/frameui/configuration/effects/"},
                                    {label: "Messages and Languages", link: "/frameui/configuration/messages/"},
                                ],
                            },
                            {
                                label: "Resources",
                                items: [
                                    {label: "Troubleshooting", link: "/frameui/troubleshooting/"},
                                    {label: "Studio Documentation", link: "https://docs.despical.dev/frameui-studio/", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                ],
                            },
                        ],
                    },
                    {
                        label: "FrameUI Studio",
                        id: "frameui-studio",
                        link: "/frameui-studio/",
                        icon: "frameui-studio",
                        items: [
                            {
                                label: "Create",
                                items: [
                                    {label: "Your First Effect", link: "/frameui-studio/first-effect/"},
                                    {label: "Design and Layout", link: "/frameui-studio/design/"},
                                    {label: "Motion and Timing", link: "/frameui-studio/motion/"},
                                ],
                            },
                            {
                                label: "Manage",
                                items: [
                                    {label: "Connect Your Server", link: "/frameui-studio/server-connection/"},
                                    {label: "Import and Export", link: "/frameui-studio/import-export/"},
                                    {label: "Library and Shortcuts", link: "/frameui-studio/library/"},
                                ],
                            },
                            {
                                label: "Resources",
                                items: [
                                    {label: "Troubleshooting", link: "/frameui-studio/troubleshooting/"},
                                    {label: "Plugin Documentation", link: "https://docs.despical.dev/frameui/", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                    {label: "Source Code", link: "https://github.com/Despical/FrameUIStudio", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                ],
                            },
                        ],
                    },
                    {
                        label: "RVPanel",
                        id: "rvpanel",
                        link: "/rvpanel/",
                        icon: "rvpanel",
                        items: [
                            {
                                label: "Getting Started",
                                items: [
                                    {label: "Introduction", link: "/rvpanel/"},
                                    {label: "Installation & Setup", link: "/rvpanel/getting-started/"},
                                ]
                            },
                            {
                                label: "Features",
                                items: [
                                    {label: "Repair & Guard", link: "/rvpanel/repair/"},
                                    {label: "Drivetrain", link: "/rvpanel/drivetrain/"},
                                    {label: "Engine Control", link: "/rvpanel/engine/"},
                                    {label: "Camera", link: "/rvpanel/camera/"},
                                    {label: "Transmission", link: "/rvpanel/transmission/"},
                                    {label: "Turbo", link: "/rvpanel/turbo/"},
                                    {label: "Player", link: "/rvpanel/player/"},
                                    {label: "Time & Weather", link: "/rvpanel/time/"},
                                ]
                            },
                        ]
                    },
                    {
                        label: "Port Bridge",
                        id: "portbridge",
                        link: "/port-bridge/",
                        icon: "portbridge",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/port-bridge/getting-started/"},
                                    {label: "Compatibility", link: "/port-bridge/compatibility/"},
                                    {label: "Tunnels and Relays", link: "/port-bridge/tunnels-and-relays/"},
                                ],
                            },
                            {
                                label: "Reference",
                                items: [
                                    {label: "Commands", link: "/port-bridge/commands/"},
                                    {label: "Permissions", link: "/port-bridge/permissions/"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/port-bridge/configuration/config/"},
                                    {label: "messages.yml", link: "/port-bridge/configuration/messages/"},
                                ],
                            },
                            {
                                label: "Development",
                                items: [
                                    {label: "Developer Reference", link: "/port-bridge/developers/"},
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "Troubleshooting", link: "/port-bridge/troubleshooting/"},
                                ],
                            },
                            {
                                label: "Resources",
                                items: [
                                    {label: "Javadocs", link: "https://javadoc.despical.dev/portbridge/", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                    {label: "Source Code", link: "https://github.com/Despical/PortBridge", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                    {label: "Issue Tracker", link: "https://github.com/Despical/PortBridge/issues", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                ],
                            },
                        ],
                    },
                    {
                        label: "Pixel Painter",
                        id: "pixel-painter",
                        link: "/pixel-painter/",
                        icon: "pixel-painter",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/pixel-painter/getting-started/"},
                                    {label: "Compatibility", link: "/pixel-painter/compatibility/"},
                                    {label: "Core Concepts", link: "/pixel-painter/concepts/"},
                                    {label: "Creating Paintings", link: "/pixel-painter/creating-paintings/"},
                                    {label: "Image Files and Downloads", link: "/pixel-painter/image-files/"},
                                    {label: "Palettes and Dithering", link: "/pixel-painter/palettes-and-dithering/"},
                                ],
                            },
                            {
                                label: "Administration",
                                items: [
                                    {label: "Commands", link: "/pixel-painter/commands/"},
                                    {label: "Permissions", link: "/pixel-painter/permissions/"},
                                    {label: "Operations and Recovery", link: "/pixel-painter/operations-and-recovery/"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/pixel-painter/configuration/config/"},
                                    {label: "messages.yml", link: "/pixel-painter/configuration/messages/"},
                                    {label: "palette.yml", link: "/pixel-painter/configuration/palette/"},
                                ],
                            },
                            {
                                label: "Reference",
                                items: [
                                    {label: "Developer Reference", link: "/pixel-painter/developers/"},
                                    {label: "Troubleshooting", link: "/pixel-painter/troubleshooting/"},
                                    {label: "FAQ", link: "/pixel-painter/misc/faq/"},
                                ],
                            },
                            {
                                label: "Resources",
                                items: [
                                    {label: "Javadocs", link: "https://javadoc.despical.dev/pixel-painter/", attrs: {target: "_blank", rel: "noopener noreferrer"}},
                                ],
                            },
                        ],
                    },
                    {
                        label: "Maze Engine",
                        id: "maze-engine",
                        link: "/maze-engine/",
                        icon: "maze-engine",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/maze-engine/getting-started/"},
                                    {label: "Core Concepts", link: "/maze-engine/concepts/"},
                                    {label: "Creating Mazes", link: "/maze-engine/creating-mazes/"},
                                    {label: "Previews and Route Guides", link: "/maze-engine/previews-and-guides/"},
                                ],
                            },
                            {
                                label: "Themes and Generation",
                                items: [
                                    {label: "Presets", link: "/maze-engine/presets/"},
                                    {label: "Preset Gallery", link: "/maze-engine/preset-gallery/"},
                                    {label: "Generation and Geometry", link: "/maze-engine/generation/"},
                                ],
                            },
                            {
                                label: "Administration",
                                items: [
                                    {label: "Commands", link: "/maze-engine/commands/"},
                                    {label: "Permissions", link: "/maze-engine/permissions/"},
                                    {label: "Operations and Recovery", link: "/maze-engine/operations-and-recovery/"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/maze-engine/configuration/config/"},
                                    {label: "messages.yml", link: "/maze-engine/configuration/messages/"},
                                    {label: "Integrations", link: "/maze-engine/integrations/"},
                                    {label: "PlaceholderAPI", link: "/maze-engine/placeholders/"},
                                ],
                            },
                            {
                                label: "Developer API",
                                items: [
                                    {label: "Getting Started", link: "/maze-engine/api/getting-started/"},
                                    {label: "Operations and Events", link: "/maze-engine/api/operations-and-events/"},
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "Troubleshooting", link: "/maze-engine/misc/faq/"},
                                    {
                                        label: "Javadocs",
                                        link: "https://javadoc.despical.dev/maze-engine/",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                    {
                                        label: "Source Code",
                                        link: "https://github.com/Despical/MazeEngine",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                    {
                                        label: "Issue Tracker",
                                        link: "https://github.com/Despical/MazeEngine/issues",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Particle Text",
                        id: "particle-text",
                        link: "/particle-text/",
                        icon: "particle-text",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {label: "Getting Started", link: "/particle-text/getting-started"},
                                    {label: "Creating Renderers", link: "/particle-text/creating-renderers"},
                                ],
                            },
                            {
                                label: "Mechanics",
                                items: [
                                    {label: "Rendering and Performance", link: "/particle-text/mechanics/rendering-and-performance"},
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {label: "Admin Commands", link: "/particle-text/commands/admin"},
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {label: "config.yml", link: "/particle-text/configuration/config"},
                                    {label: "messages.yml", link: "/particle-text/configuration/messages"},
                                    {label: "renderers.yml", link: "/particle-text/configuration/renderers"},
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {label: "PlaceholderAPI", link: "/particle-text/placeholders/general"},
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {label: "FAQ", link: "/particle-text/misc/faq"},
                                    {
                                        label: "Javadocs",
                                        link: "https://javadoc.despical.dev/particle-text/",
                                        attrs: {target: "_blank"},
                                    },
                                    {label: "Source Code", link: "https://github.com/Despical/ParticleText"},
                                    {
                                        label: "Create an Issue",
                                        link: "https://github.com/Despical/ParticleText/issues/new/choose",
                                        attrs: {target: "_blank"},
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "One in the Chamber",
                        id: "one-in-the-chamber",
                        link: "/one-in-the-chamber/",
                        icon: "one-in-the-chamber",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/one-in-the-chamber/getting-started",
                                    },
                                    {
                                        label: "Gameplay Overview",
                                        link: "/one-in-the-chamber/gameplay",
                                    },
                                    {
                                        label: "Arena Setup",
                                        link: "/one-in-the-chamber/arena-setup",
                                    },
                                    {
                                        label: "Upgrading from 2.x",
                                        link: "/one-in-the-chamber/upgrade",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Player Commands",
                                        link: "/one-in-the-chamber/commands/player",
                                    },
                                    {
                                        label: "Arena Commands",
                                        link: "/one-in-the-chamber/commands/arena",
                                    },
                                    {
                                        label: "Admin Commands",
                                        link: "/one-in-the-chamber/commands/admin",
                                    },
                                    {
                                        label: "Debug Commands",
                                        link: "/one-in-the-chamber/commands/debug",
                                    },
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/one-in-the-chamber/configuration/config",
                                    },
                                    {
                                        label: "rewards.yml",
                                        link: "/one-in-the-chamber/configuration/rewards",
                                    },
                                    {
                                        label: "arenas.yml",
                                        link: "/one-in-the-chamber/configuration/arenas",
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/one-in-the-chamber/configuration/messages",
                                    },
                                    {
                                        label: "scoreboard.yml",
                                        link: "/one-in-the-chamber/configuration/scoreboard",
                                    },
                                    {
                                        label: "bossbar.yml",
                                        link: "/one-in-the-chamber/configuration/bossbar",
                                    },
                                    {
                                        label: "items.yml",
                                        link: "/one-in-the-chamber/configuration/items",
                                    },
                                    {
                                        label: "signs.yml",
                                        link: "/one-in-the-chamber/configuration/signs",
                                    },
                                    {
                                        label: "sounds.yml",
                                        link: "/one-in-the-chamber/configuration/sounds",
                                    },
                                    {
                                        label: "mysql.yml",
                                        link: "/one-in-the-chamber/configuration/mysql",
                                    },
                                    {
                                        label: "GUI Menus",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "stats-menu.yml",
                                                link: "/one-in-the-chamber/configuration/menu/stats",
                                            },
                                            {
                                                label: "setup-menu.yml",
                                                link: "/one-in-the-chamber/configuration/menu/setup",
                                            },
                                            {
                                                label: "spectator-settings-menu.yml",
                                                link: "/one-in-the-chamber/configuration/menu/spectator-settings",
                                            },
                                            {
                                                label: "spectator-teleporter-menu.yml",
                                                link: "/one-in-the-chamber/configuration/menu/spectator-teleporter",
                                            },
                                        ],
                                    },
                                    {
                                        label: "Other Files",
                                        link: "/one-in-the-chamber/configuration/other-files",
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "Arrow Trails",
                                        link: "/one-in-the-chamber/features/arrow-trails",
                                    },
                                    {
                                        label: "Combat & Respawns",
                                        link: "/one-in-the-chamber/features/combat",
                                    },
                                    {
                                        label: "Spectator Mode",
                                        link: "/one-in-the-chamber/features/spectator-mode",
                                    },
                                    {
                                        label: "Arena Music",
                                        link: "/one-in-the-chamber/features/music",
                                    },
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {
                                        label: "General Placeholders",
                                        link: "/one-in-the-chamber/placeholders/general",
                                    },
                                    {
                                        label: "Leaderboard Placeholders",
                                        link: "/one-in-the-chamber/placeholders/leaderboard",
                                    },
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {
                                        label: "OITC API",
                                        link: "/one-in-the-chamber/api/oitc-api",
                                    },
                                    {
                                        label: "Game Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "GameEvent",
                                                link: "/one-in-the-chamber/api/game-events/game-event",
                                            },
                                            {
                                                label: "GameStartEvent",
                                                link: "/one-in-the-chamber/api/game-events/game-start-event",
                                            },
                                            {
                                                label: "GameEndEvent",
                                                link: "/one-in-the-chamber/api/game-events/game-end-event",
                                            },
                                            {
                                                label: "GameStopEvent",
                                                link: "/one-in-the-chamber/api/game-events/game-stop-event",
                                            },
                                            {
                                                label: "GameStateChangeEvent",
                                                link: "/one-in-the-chamber/api/game-events/game-state-change-event",
                                            },
                                        ],
                                    },
                                    {
                                        label: "Player Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "PlayerEvent",
                                                link: "/one-in-the-chamber/api/player-events/player-event",
                                            },
                                            {
                                                label: "PlayerJoinAttemptEvent",
                                                link: "/one-in-the-chamber/api/player-events/player-join-attempt-event",
                                            },
                                            {
                                                label: "PlayerLeaveGameEvent",
                                                link: "/one-in-the-chamber/api/player-events/player-leave-game-event",
                                            },
                                            {
                                                label: "PlayerKillEvent",
                                                link: "/one-in-the-chamber/api/player-events/player-kill-event",
                                            },
                                            {
                                                label: "PlayerStatisticChangeEvent",
                                                link: "/one-in-the-chamber/api/player-events/player-statistic-change-event",
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/one-in-the-chamber/misc/faq",
                                    },
                                    {
                                        label: "Javadocs",
                                        link: "https://javadoc.despical.dev/one-in-the-chamber/",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                    {
                                        label: "Source Code",
                                        link: "https://github.com/Despical/OITC",
                                        attrs: {target: "_blank"},
                                    },
                                    {
                                        label: "Create an Issue",
                                        link: "https://github.com/Despical/OITC/issues/new/choose",
                                        attrs: {target: "_blank"},
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "TNT Run",
                        id: "tnt-run",
                        link: "/tnt-run/",
                        icon: "tnt-run",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/tnt-run/getting-started",
                                    },
                                    {
                                        label: "Gameplay Overview",
                                        link: "/tnt-run/gameplay",
                                    },
                                    {
                                        label: "Arena Setup",
                                        link: "/tnt-run/arena-setup",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Player Commands",
                                        link: "/tnt-run/commands/player",
                                    },
                                    {
                                        label: "Arena Commands",
                                        link: "/tnt-run/commands/arena",
                                    },
                                    {
                                        label: "Admin Commands",
                                        link: "/tnt-run/commands/admin",
                                    },
                                    {
                                        label: "Debug Commands",
                                        link: "/tnt-run/commands/debug",
                                    },
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/tnt-run/configuration/config",
                                    },
                                    {
                                        label: "rewards.yml",
                                        link: "/tnt-run/configuration/rewards",
                                    },
                                    {
                                        label: "block-removal.yml",
                                        link: "/tnt-run/configuration/block-removal",
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/tnt-run/configuration/messages",
                                    },
                                    {
                                        label: "scoreboard.yml",
                                        link: "/tnt-run/configuration/scoreboard",
                                    },
                                    {
                                        label: "bossbar.yml",
                                        link: "/tnt-run/configuration/bossbar",
                                    },
                                    {
                                        label: "items.yml",
                                        link: "/tnt-run/configuration/items",
                                    },
                                    {
                                        label: "signs.yml",
                                        link: "/tnt-run/configuration/signs",
                                    },
                                    {
                                        label: "sounds.yml",
                                        link: "/tnt-run/configuration/sounds",
                                    },
                                    {
                                        label: "mysql.yml",
                                        link: "/tnt-run/configuration/mysql",
                                    },
                                    {
                                        label: "GUI Menus",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "stats-menu.yml",
                                                link: "/tnt-run/configuration/menu/stats",
                                            },
                                            {
                                                label: "setup-menu.yml",
                                                link: "/tnt-run/configuration/menu/setup",
                                            },
                                            {
                                                label: "spectator-settings-menu.yml",
                                                link: "/tnt-run/configuration/menu/spectator-settings",
                                            },
                                            {
                                                label: "spectator-teleporter-menu.yml",
                                                link: "/tnt-run/configuration/menu/spectator-teleporter",
                                            },
                                        ],
                                    },
                                    {
                                        label: "Other Files",
                                        link: "/tnt-run/configuration/other-files",
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "Double Jumps",
                                        link: "/tnt-run/features/double-jumps",
                                    },
                                    {
                                        label: "Block Removal & Recovery",
                                        link: "/tnt-run/features/block-safety",
                                    },
                                    {
                                        label: "Spectator Mode",
                                        link: "/tnt-run/features/spectator-mode",
                                    },
                                    {
                                        label: "Arena Music",
                                        link: "/tnt-run/features/music",
                                    },
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {
                                        label: "General Placeholders",
                                        link: "/tnt-run/placeholders/general",
                                    },
                                    {
                                        label: "Leaderboard Placeholders",
                                        link: "/tnt-run/placeholders/leaderboard",
                                    },
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {
                                        label: "TNT Run API",
                                        link: "/tnt-run/api/tnt-run-api",
                                    },
                                    {
                                        label: "Game Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "GameEvent",
                                                link: "/tnt-run/api/game-events/game-event",
                                            },
                                            {
                                                label: "GameStartEvent",
                                                link: "/tnt-run/api/game-events/game-start-event",
                                            },
                                            {
                                                label: "GameEndEvent",
                                                link: "/tnt-run/api/game-events/game-end-event",
                                            },
                                            {
                                                label: "GameStopEvent",
                                                link: "/tnt-run/api/game-events/game-stop-event",
                                            },
                                            {
                                                label: "GameStateChangeEvent",
                                                link: "/tnt-run/api/game-events/game-state-change-event",
                                            },
                                        ],
                                    },
                                    {
                                        label: "Player Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "PlayerEvent",
                                                link: "/tnt-run/api/player-events/player-event",
                                            },
                                            {
                                                label: "PlayerJoinAttemptEvent",
                                                link: "/tnt-run/api/player-events/player-join-attempt-event",
                                            },
                                            {
                                                label: "PlayerLeaveGameEvent",
                                                link: "/tnt-run/api/player-events/player-leave-game-event",
                                            },
                                            {
                                                label: "PlayerDoubleJumpEvent",
                                                link: "/tnt-run/api/player-events/player-double-jump-event",
                                            },
                                            {
                                                label: "PlayerEliminateEvent",
                                                link: "/tnt-run/api/player-events/player-eliminate-event",
                                            },
                                            {
                                                label: "PlayerStatisticChangeEvent",
                                                link: "/tnt-run/api/player-events/player-statistic-change-event",
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/tnt-run/misc/faq",
                                    },
                                    {
                                        label: "Javadocs",
                                        link: "https://javadoc.despical.dev/tnt-run/",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                    {
                                        label: "Source Code",
                                        link: "https://github.com/Despical/TNTRun",
                                        attrs: {target: "_blank"},
                                    },
                                    {
                                        label: "Create an Issue",
                                        link: "https://github.com/Despical/TNTRun/issues/new/choose",
                                        attrs: {target: "_blank"},
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "KOTL",
                        id: "kotl",
                        link: "/kotl/",
                        icon: "kotl",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/kotl/getting-started",
                                    },
                                    {
                                        label: "Gameplay Overview",
                                        link: "/kotl/gameplay",
                                    },
                                    {
                                        label: "Arena Setup",
                                        link: "/kotl/arena-setup",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Player Commands",
                                        link: "/kotl/commands/player",
                                    },
                                    {
                                        label: "Arena Commands",
                                        link: "/kotl/commands/arena",
                                    },
                                    {
                                        label: "Admin Commands",
                                        link: "/kotl/commands/admin",
                                    },
                                    {
                                        label: "Debug Commands",
                                        link: "/kotl/commands/debug",
                                    },
                                ],
                            },
                            {
                                label: "Configuration",
                                collapsed: true,
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/kotl/configuration/config",
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/kotl/configuration/messages",
                                    },
                                    {
                                        label: "scoreboard.yml",
                                        link: "/kotl/configuration/scoreboard",
                                    },
                                    {
                                        label: "bossbar.yml",
                                        link: "/kotl/configuration/bossbar",
                                    },
                                    {
                                        label: "items.yml",
                                        link: "/kotl/configuration/items",
                                    },
                                    {
                                        label: "rewards.yml",
                                        link: "/kotl/configuration/rewards",
                                    },
                                    {
                                        label: "mysql.yml",
                                        link: "/kotl/configuration/mysql",
                                    },
                                    {
                                        label: "GUI Menus",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "stats-menu.yml",
                                                link: "/kotl/configuration/menu/stats",
                                            },
                                            {
                                                label: "setup-menu.yml",
                                                link: "/kotl/configuration/menu/setup",
                                            },
                                        ],
                                    },
                                    {
                                        label: "Other Files",
                                        link: "/kotl/configuration/other-files",
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "King Mechanics",
                                        link: "/kotl/features/king-mechanics",
                                    },
                                    {
                                        label: "Arena Detection & Player State",
                                        link: "/kotl/features/arena-detection",
                                    },
                                    {
                                        label: "Statistics & Records",
                                        link: "/kotl/features/statistics-and-records",
                                    },
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {
                                        label: "General Placeholders",
                                        link: "/kotl/placeholders/general",
                                    },
                                    {
                                        label: "Leaderboard Placeholders",
                                        link: "/kotl/placeholders/leaderboard",
                                    },
                                ],
                            },
                            {
                                label: "Developer API",
                                collapsed: true,
                                items: [
                                    {
                                        label: "KOTL API",
                                        link: "/kotl/api/kotl-api",
                                    },
                                    {
                                        label: "Game Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "GameEvent",
                                                link: "/kotl/api/game-events/game-event",
                                            },
                                            {
                                                label: "GameStopEvent",
                                                link: "/kotl/api/game-events/game-stop-event",
                                            },
                                        ],
                                    },
                                    {
                                        label: "Player Events",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "PlayerEvent",
                                                link: "/kotl/api/player-events/player-event",
                                            },
                                            {
                                                label: "PlayerEnterArenaEvent",
                                                link: "/kotl/api/player-events/player-enter-arena-event",
                                            },
                                            {
                                                label: "PlayerLeaveArenaEvent",
                                                link: "/kotl/api/player-events/player-leave-arena-event",
                                            },
                                            {
                                                label: "PlayerBecomeKingEvent",
                                                link: "/kotl/api/player-events/player-become-king-event",
                                            },
                                            {
                                                label: "PlayerStatisticChangeEvent",
                                                link: "/kotl/api/player-events/player-statistic-change-event",
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/kotl/misc/faq",
                                    },
                                    {
                                        label: "Javadocs",
                                        link: "https://javadoc.despical.dev/kotl/",
                                        attrs: {target: "_blank", rel: "noopener noreferrer"},
                                    },
                                    {
                                        label: "Source Code",
                                        link: "https://github.com/Despical/KOTL",
                                        attrs: {target: "_blank"},
                                    },
                                    {
                                        label: "Create an Issue",
                                        link: "https://github.com/Despical/KOTL/issues/new/choose",
                                        attrs: {target: "_blank"},
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Warden Party",
                        link: "/warden-party/",
                        icon: "warden-party",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/warden-party/getting-started",
                                    },
                                    {
                                        label: "Gameplay Overview",
                                        link: "/warden-party/gameplay",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Admin Commands",
                                        link: "/warden-party/commands/admin",
                                    },
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/warden-party/configuration/config",
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/warden-party/configuration/messages",
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "Schedulers",
                                        link: "/warden-party/features/schedulers",
                                    },
                                    {
                                        label: "Natural Spawning",
                                        link: "/warden-party/features/natural-spawning",
                                    },
                                    {
                                        label: "Phantom Phase",
                                        link: "/warden-party/features/phantom-phase",
                                    },
                                    {
                                        label: "Abilities & Phases",
                                        link: "/warden-party/features/abilities-and-phases",
                                    },
                                    {
                                        label: "Rewards & Commands",
                                        link: "/warden-party/features/rewards-and-commands",
                                    },
                                    {
                                        label: "Examples",
                                        link: "/warden-party/examples",
                                    },
                                ],
                            },
                            {
                                label: "Integrations",
                                items: [
                                    {
                                        label: "MythicMobs",
                                        link: "/warden-party/integrations/mythicmobs",
                                    },
                                    {
                                        label: "ModelEngine",
                                        link: "/warden-party/integrations/modelengine",
                                    },
                                ],
                            },
                            {
                                label: "Placeholders",
                                items: [
                                    {
                                        label: "General Placeholders",
                                        link: "/warden-party/placeholders/general",
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "FAQ",
                                        link: "/warden-party/misc/faq",
                                    },
                                    {
                                        label: "Source Access",
                                        link: "/source-access",
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Eat Everything",
                        link: "/eat-everything/",
                        icon: "eat-everything",
                        items: [
                            {
                                label: "Basics",
                                items: [
                                    {
                                        label: "Getting Started",
                                        link: "/eat-everything/getting-started",
                                    },
                                ],
                            },
                            {
                                label: "Commands",
                                items: [
                                    {
                                        label: "Command Reference",
                                        link: "/eat-everything/commands/admin",
                                    },
                                    {
                                        label: "Permissions",
                                        link: "/eat-everything/commands/permissions",
                                    },
                                ],
                            },
                            {
                                label: "Configuration",
                                items: [
                                    {
                                        label: "config.yml",
                                        link: "/eat-everything/configuration/config",
                                    },
                                    {
                                        label: "messages.yml",
                                        link: "/eat-everything/configuration/messages",
                                    },
                                    {
                                        label: "food-components.yml",
                                        link: "/eat-everything/configuration/food-components",
                                    },
                                ],
                            },
                            {
                                label: "Features",
                                items: [
                                    {
                                        label: "Live Item Editing",
                                        link: "/eat-everything/features/live-item-editing",
                                    },
                                    {
                                        label: "Custom Food Components",
                                        link: "/eat-everything/features/custom-food-components",
                                    },
                                    {
                                        label: "Recipes",
                                        link: "/eat-everything/features/recipes",
                                    },
                                ],
                            },
                            {
                                label: "Miscellaneous",
                                items: [
                                    {
                                        label: "Troubleshooting",
                                        link: "/eat-everything/misc/troubleshooting",
                                    },
                                    {
                                        label: "FAQ",
                                        link: "/eat-everything/misc/faq",
                                    },
                                    {
                                        label: "Source Access",
                                        link: "/source-access",
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Spigot Sales Webhook",
                        link: "/spigot-webhook/",
                        icon: "spigot-webhook",
                        items: [
                            {
                                label: "Spigot Sales Webhook",
                                items: [
                                    {
                                        label: "Basics",
                                        items: [
                                            {label: "Overview", slug: "spigot-webhook"},
                                            {label: "Getting Started", slug: "spigot-webhook/getting-started"},
                                            {label: "Configuration", slug: "spigot-webhook/configuration"},
                                        ],
                                    },
                                    {
                                        label: "Operation",
                                        items: [
                                            {label: "Running the Worker", slug: "spigot-webhook/running"},
                                            {label: "Docker", slug: "spigot-webhook/docker"},
                                            {label: "State File", slug: "spigot-webhook/state-file"},
                                        ],
                                    },
                                    {
                                        label: "Troubleshooting",
                                        items: [
                                            {label: "Troubleshooting", slug: "spigot-webhook/troubleshooting"},
                                            {
                                                label: "Create an Issue",
                                                link: "https://github.com/Despical/SpigotSalesWebhook/issues/new/choose",
                                                attrs: {target: "_blank"},
                                            },
                                        ],
                                    },
                                    {
                                        label: "Project",
                                        items: [
                                            {
                                                label: "GitHub Repository",
                                                link: "https://github.com/Despical/SpigotSalesWebhook",
                                                attrs: {target: "_blank"},
                                            },
                                            {
                                                label: "Contributing",
                                                link: "https://github.com/Despical/SpigotSalesWebhook/blob/main/CONTRIBUTING.md",
                                                attrs: {target: "_blank"},
                                            },
                                            {
                                                label: "Security Policy",
                                                link: "https://github.com/Despical/SpigotSalesWebhook/blob/main/SECURITY.md",
                                                attrs: {target: "_blank"},
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        label: "Command Framework",
                        link: '/command-framework/',
                        icon: 'command-framework',
                        items: [
                            {
                                label: 'Command Framework',
                                items: [
                                    {
                                        label: "Getting Started",
                                        items: [
                                            {label: "Overview", slug: 'command-framework/getting-started'},
                                            {label: "Command Basics", slug: 'command-framework/command-basics'},
                                        ]
                                    },
                                    {
                                        label: "Command Core",
                                        items: [
                                            {label: "Command Arguments", slug: 'command-framework/command-arguments'},
                                            {label: "Subcommands & Error Messages", slug: 'command-framework/subcommands-and-error-messages'},
                                            {label: "Command Cooldowns", slug: 'command-framework/command-cooldowns'},
                                        ]
                                    },
                                    {
                                        label: "Customization",
                                        items: [
                                            {label: "Custom Parameters", slug: 'command-framework/custom-parameters'},
                                            {label: "Custom Command Arguments", slug: 'command-framework/custom-command-arguments'},
                                            {label: "Message Formatting", slug: 'command-framework/message-formatting'},
                                            {label: "Runtime Command Attributes", slug: 'command-framework/runtime-command-attributes'},
                                        ]
                                    },
                                    {
                                        label: "Examples",
                                        items: [
                                            {label: "Command Examples", slug: "command-framework/examples"},
                                        ]
                                    },
                                    {
                                        label: "Support",
                                        collapsed: true,
                                        items: [
                                            {
                                                label: "Issue Tracker",
                                                link: "https://github.com/Despical/CommandFramework/issues/new/choose",
                                                attrs: {target: "_blank"}
                                            },
                                            {
                                                label: "Spigot Discussion",
                                                link: "https://spigotmc.org/threads/494383/page-100",
                                                attrs: {target: "_blank"}
                                            },
                                        ]
                                    },
                                    {
                                        label: "Documents",
                                        items: [
                                            {
                                                label: "Javadocs",
                                                link: "https://javadoc.despical.dev/command-framework/",
                                                attrs: {target: "_blank"}
                                            },
                                        ]
                                    },
                                    {
                                        label: "FAQ",
                                        items: [
                                            {
                                                label: "Relocate the Framework",
                                                slug: "command-framework/relocate-the-framework"
                                            },
                                            {
                                                label: "Register Commands inside a Package",
                                                slug: "command-framework/register-commands-in-a-package"
                                            },
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ], {
                    exclude: ["/source-access"],
                    topics: {
                        "one-in-the-chamber": ["/one-in-the-chamber/configuration/menus"],
                        "tnt-run": ["/tnt-run/configuration/menus"],
                        "kotl": ["/kotl/configuration/menus"],
                        "whack-me": ["/whack-me/configuration/menus"],
                    },
                })
            ],
            head: [
                {
                    tag: 'meta',
                    attrs: { name: 'twitter:card', content: 'summary' },
                },
                {
                    tag: 'meta',
                    attrs: { property: 'og:type', content: 'website' },
                },
                {
                    tag: 'script',
                    attrs: {
                        src: `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`,
                        async: true,
                    },
                },
                {
                    tag: 'script',
                    content: `
                      window.dataLayer = window.dataLayer || [];
                      function gtag(){dataLayer.push(arguments);}
                      gtag('js', new Date());
            
                      gtag('config', '${googleAnalyticsId}');
                      `,
                },
            ],
        }),
    ],
});

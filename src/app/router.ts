import { createRouter, createWebHistory } from "vue-router"
import Home from "@/pages/Home.vue"
import About from "@/pages/About.vue"
import Services from "@/pages/Services.vue"
import Portfolio from "@/pages/Portfolio.vue"
import Blog from "@/pages/Blog.vue"
import Contact from "@/pages/Contact.vue"

const router = createRouter({
    history: createWebHistory(),
    routes: [
        // ── Home ─────────────────────────────────────────────────────────────────
        {
            path: "/home",
            name: "home",
            component: Home,
        },
        // ── About ────────────────────────────────────────────────────────────────
        {
            path: "/about",
            name: "about",
            component: About,
        },
        // ── Services ─────────────────────────────────────────────────────────────
        {
            path: "/services",
            name: "services",
            component: Services,
        },
        // ── Portfolio ────────────────────────────────────────────────────────────
        {
            path: "/portfolio",
            name: "portfolio",
            component: Portfolio,
        },
        // ── Blog ─────────────────────────────────────────────────────────────────
        {
            path: "/blog",
            name: "blog",
            component: Blog,
        },
        // ── Contact ──────────────────────────────────────────────────────────────
        {
            path: "/contact",
            name: "contact",
            component: Contact,
        },

        // ── Fallback ─────────────────────────────────────────────────────────────
        {
            path: "/:pathMatch(.*)*",
            redirect: "/home",
        },
    ],
})
export default router
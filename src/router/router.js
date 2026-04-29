import { lazy } from "react";

export const Home =lazy(()=> import("../pages/Home/Home"))
export const Servis =lazy(()=> import("../pages/Servis/Servis"))
export const Blog =lazy(()=> import("../pages/Blog/Blog"))
export const Contact =lazy(()=> import("../pages/Contact/Contact"))
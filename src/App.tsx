import { lazy } from 'react'
import { createBrowserRouter, createHashRouter, RouterProvider, Navigate } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'

const pages = {
  collection: () => import('@/pages/Collection'),
  product: () => import('@/pages/Product'),
  ingredients: () => import('@/pages/Ingredients'),
  story: () => import('@/pages/Story'),
  journal: () => import('@/pages/Journal'),
  article: () => import('@/pages/Article'),
  faq: () => import('@/pages/Faq'),
  contact: () => import('@/pages/Contact'),
  policy: () => import('@/pages/Policy'),
  notFound: () => import('@/pages/NotFound'),
}
const Collection = lazy(pages.collection)
const Product = lazy(pages.product)
const Ingredients = lazy(pages.ingredients)
const Story = lazy(pages.story)
const Journal = lazy(pages.journal)
const Article = lazy(pages.article)
const Faq = lazy(pages.faq)
const Contact = lazy(pages.contact)
const Policy = lazy(pages.policy)
const NotFound = lazy(pages.notFound)

/** Load the current route's chunk before first render so prerendered HTML stays on screen (no loading flash). */
export function preloadRoute(path: string) {
  const table: [RegExp, () => Promise<unknown>][] = [
    [/^\/$/, () => Promise.resolve()],
    [/^\/collection\/?$/, pages.collection],
    [/^\/collection\/.+/, pages.product],
    [/^\/ingredients/, pages.ingredients],
    [/^\/story/, pages.story],
    [/^\/journal\/?$/, pages.journal],
    [/^\/journal\/.+/, pages.article],
    [/^\/faq/, pages.faq],
    [/^\/contact/, pages.contact],
    [/^\/policies\/.+/, pages.policy],
  ]
  const hit = table.find(([re]) => re.test(path))
  return (hit ? hit[1]() : Promise.resolve()).catch(() => undefined)
}

/** Legacy nowa-pro.com paths redirect to their new homes so old links keep working. */
const legacy: [string, string][] = [
  ['/our-story', '/story'],
  ['/products', '/collection'],
  ['/blog', '/journal'],
  ['/learn', '/journal'],
  ['/faq-policies', '/faq'],
  ['/contact-us', '/contact'],
  ['/cart', '/contact?topic=order'],
  ['/checkout', '/contact?topic=order'],
  ['/login', '/contact?topic=support'],
  ['/orders', '/contact?topic=support'],
  ['/wishlist', '/collection'],
]

/** Preview builds (VITE_PREVIEW=1) use hash routing so they work from any hosting path. */
const createRouter = import.meta.env.VITE_PREVIEW ? createHashRouter : createBrowserRouter
const router = createRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/collection', element: <Collection /> },
      { path: '/collection/:slug', element: <Product /> },
      { path: '/ingredients', element: <Ingredients /> },
      { path: '/story', element: <Story /> },
      { path: '/journal', element: <Journal /> },
      { path: '/journal/:slug', element: <Article /> },
      { path: '/learn/truth-be-told/:slug', element: <LegacyArticle /> },
      { path: '/faq', element: <Faq /> },
      { path: '/contact', element: <Contact /> },
      { path: '/policies/:slug', element: <Policy /> },
      ...legacy.map(([from, to]) => ({ path: from, element: <Navigate to={to} replace /> })),
      { path: '*', element: <NotFound /> },
    ],
  },
], { future: { v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true, v7_partialHydration: true, v7_skipActionErrorRevalidation: true } })

function LegacyArticle() {
  const slug = (import.meta.env.VITE_PREVIEW ? window.location.hash : window.location.pathname).split('/').pop()
  return <Navigate to={`/journal/${slug}`} replace />
}

export default function App() {
  return <RouterProvider router={router} future={{ v7_startTransition: true }} />
}

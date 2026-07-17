import Link from 'next/link'
import { Check, Search, Sparkles, UserRound } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12'

function unique(posts: SitePost[]) {
  return Array.from(new Map(posts.filter(Boolean).map((post) => [post.slug || post.id || post.title, post])).values())
}

function poolOf(posts: SitePost[], sections: HomeTimeSection[]) {
  return unique([...posts, ...sections.flatMap((section) => section.posts)])
}

function hrefOf(task: TaskKey, route: string, post: SitePost) {
  return postHref(task, post, route)
}

function ProfileVisual({ post }: { post?: SitePost }) {
  return (
    <div className="dastpich-network relative mx-auto aspect-square w-full max-w-[560px]">
      <div className="absolute inset-[9%] rounded-full border border-[#3157ff]/35" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-[#3157ff]/35" />
      <div className="absolute left-1/2 top-[10%] h-[80%] w-px -translate-x-1/2 bg-[#3157ff]/25" />
      <div className="absolute left-[10%] top-1/2 h-px w-[80%] -translate-y-1/2 bg-[#3157ff]/25" />
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[12px] border-[#dce3ff] bg-[#3157ff] text-3xl font-black text-white shadow-xl">D</div>
      <div className="network-card absolute left-[2%] top-[30%] flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-xl">
        <div className="h-12 w-12 overflow-hidden rounded-xl bg-[#e8eceb]">{post ? <img src={getEditablePostImage(post)} alt="" className="h-full w-full object-cover" /> : <UserRound className="m-3 h-6 w-6" />}</div>
        <div><p className="max-w-32 truncate text-sm font-bold">{post?.title || 'New profile'}</p><p className="text-xs text-black/50">Available to connect</p></div>
      </div>
      <div className="network-card network-card-delay absolute right-[1%] top-[23%] rounded-2xl border border-black/5 bg-white px-5 py-4 shadow-xl"><p className="text-xs text-black/45">New opportunity</p><p className="mt-1 text-sm font-bold">Open for offers</p></div>
      <div className="network-card absolute bottom-[18%] right-[5%] rounded-2xl border border-black/5 bg-white px-5 py-4 shadow-xl"><p className="text-xs text-emerald-600">● ACTIVE</p><p className="mt-1 text-sm font-bold">Connection started</p></div>
    </div>
  )
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections)
  return (
    <section className="bg-[#f1f3f2] px-4 pb-20 pt-4 sm:px-8">
      <div className="hero-glow mx-auto grid min-h-[660px] max-w-[1710px] overflow-hidden rounded-[2rem] border border-black/5 bg-[#e9eeec] lg:grid-cols-[1.02fr_.98fr]">
        <div className="flex flex-col justify-center px-7 py-16 sm:px-14 lg:px-20">
          <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[.16em]"><Sparkles className="h-4 w-4 text-[#3157ff]" /> {pagesContent.home.hero.badge}</div>
          <h1 className="max-w-[750px] text-balance text-5xl font-medium leading-[.98] tracking-[-.065em] text-[#101314] sm:text-6xl lg:text-[5.1rem]">Find what you need.<br /><span className="text-[#3157ff]">Meet who can help.</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-black/65">{pagesContent.home.hero.description}</p>
          <form action="/search" className="mt-9 flex max-w-2xl items-center rounded-2xl border border-black/10 bg-white p-2 shadow-[0_18px_45px_rgba(22,30,28,.08)]">
            <Search className="ml-3 h-5 w-5 text-black/40" />
            <input name="q" aria-label="Search Dastpich" placeholder="Search products, services, jobs or people" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none" />
            <button className="rounded-xl bg-[#3157ff] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#2144e8]">Search</button>
          </form>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/classified" className="rounded-full bg-[#17191a] px-6 py-3 text-sm font-bold text-white">Browse classifieds →</Link>
            <Link href="/profile" className="rounded-full border border-black/25 px-6 py-3 text-sm font-bold">Explore profiles</Link>
          </div>
        </div>
        <div className="flex items-center justify-center p-7 lg:p-14"><ProfileVisual post={pool[0]} /></div>
      </div>
      <div className={`${wrap} mt-16 text-center`}>
        <p className="text-xs font-bold uppercase tracking-[.22em] text-black/45">One place for useful connections</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {['Buy and sell confidently', 'Find skilled professionals', 'Offer trusted services', 'Build a credible profile'].map((label) => <div key={label} className="rounded-2xl border border-black/5 bg-white px-5 py-4 text-sm font-semibold text-black/60">{label}</div>)}
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections).slice(0, 12)
  if (!pool.length) return null
  return (
    <section className="overflow-hidden bg-[#f1f3f2] py-20">
      <div className={wrap}><p className="text-sm font-bold uppercase tracking-[.14em] text-[#3157ff]">Fresh on Dastpich</p><h2 className="mt-3 max-w-3xl text-4xl font-medium tracking-[-.05em] sm:text-6xl">Opportunities moving right now.</h2></div>
      <div className="auto-rail mt-12 flex w-max gap-5 px-5">
        {[...pool, ...pool].map((post, index) => (
          <Link key={`${post.slug}-${index}`} href={hrefOf(primaryTask, primaryRoute, post)} className="group w-[310px] shrink-0 overflow-hidden rounded-[1.5rem] border border-black/5 bg-white sm:w-[380px]">
            <div className="aspect-[16/10] overflow-hidden bg-[#e5e8e7]"><img src={getEditablePostImage(post)} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="p-7"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#3157ff]">{getEditableCategory(post)}</p><h3 className="mt-3 line-clamp-2 text-2xl font-semibold tracking-[-.035em]">{post.title}</h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-black/55">{getEditableExcerpt(post, 130) || 'Open the listing to view full details and connect.'}</p></div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections)
  const lead = pool[0]
  if (!lead) return null
  return (
    <section className="bg-[#f1f3f2] py-24">
      <div className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}>
        <div className="relative min-h-[570px] overflow-hidden rounded-[2rem] bg-[#101d58] p-8 sm:p-12">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] [background-size:56px_56px]" />
          <div className="relative flex h-full min-h-[480px] items-center justify-center"><img src={getEditablePostImage(lead)} alt="" className="h-72 w-72 rounded-[2rem] object-cover shadow-2xl sm:h-80 sm:w-80" /><div className="absolute bottom-5 right-0 rounded-2xl bg-white p-5 shadow-2xl"><p className="text-xs uppercase text-black/45">Featured connection</p><p className="mt-1 max-w-48 truncate font-bold">{lead.title}</p></div></div>
        </div>
        <div><p className="text-sm font-bold uppercase tracking-[.14em] text-[#3157ff]">Built for action</p><h2 className="mt-5 text-5xl font-medium leading-[1.04] tracking-[-.055em] sm:text-6xl">One clear place for every opportunity.</h2><p className="mt-7 max-w-xl text-lg leading-8 text-black/65">Whether you are hiring, selling, renting, offering a service, or introducing your work, Dastpich keeps the important details easy to understand and act on.</p><div className="mt-8 grid gap-4">{['Structured classified details', 'Identity-first professional profiles', 'Direct routes to useful contact information'].map((item) => <div key={item} className="flex items-center gap-3 text-base font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dfe5ff] text-[#3157ff]"><Check className="h-4 w-4" /></span>{item}</div>)}</div></div>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections).slice(1, 7)
  if (!pool.length) return null
  return (
    <section className="bg-[#f1f3f2] py-24">
      <div className={wrap}>
        <div className="text-center"><p className="text-sm font-bold uppercase tracking-[.14em] text-[#3157ff]">Explore the network</p><h2 className="mx-auto mt-4 max-w-4xl text-5xl font-medium tracking-[-.055em] sm:text-6xl">Products, services and people worth discovering.</h2></div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {pool.slice(0, 3).map((post, index) => <Link key={post.slug || post.id} href={hrefOf(primaryTask, primaryRoute, post)} className={`group overflow-hidden rounded-[1.7rem] bg-white ${index === 0 ? 'lg:row-span-2' : ''}`}><div className={index === 0 ? 'aspect-[4/5]' : 'aspect-[16/8]'}><img src={getEditablePostImage(post)} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div><div className="p-7"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#3157ff]">{getEditableCategory(post)}</p><h3 className="mt-3 text-2xl font-semibold tracking-[-.035em]">{post.title}</h3></div></Link>)}
        </div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="bg-[#f1f3f2] px-5 py-24">
      <div className="hero-glow mx-auto max-w-[1500px] rounded-[2rem] border border-black/5 bg-[#e6ecf0] px-6 py-24 text-center sm:px-12">
        <p className="text-sm font-bold uppercase tracking-[.14em] text-[#3157ff]">Your next connection starts here</p><h2 className="mx-auto mt-5 max-w-4xl text-5xl font-medium leading-[1.02] tracking-[-.055em] sm:text-7xl">Have something valuable to offer?</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/60">Create a classified or profile and make it easier for the right people to find you.</p><div className="mt-9 flex flex-wrap justify-center gap-3"><Link href="/create" className="rounded-full bg-[#3157ff] px-7 py-4 text-sm font-bold text-white">Create a post →</Link><Link href="/contact" className="rounded-full border border-black/30 px-7 py-4 text-sm font-bold">Contact Dastpich</Link></div>
      </div>
    </section>
  )
}

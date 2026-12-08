import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Check } from "lucide-react";
import { products } from "@/lib/products";
import { getBlogPostsForProduct } from "@/utils/content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SITE_URL } from "@/lib/site";
import {
  JsonLd,
  generateSoftwareApplicationSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo";
import { FadeInClient } from "@/components/home-animations";
import { ProductScreenshots } from "@/components/product-screenshots";
import { ProductIcon } from "@/components/product-icon";

const PRODUCTS_TITLE = "AI Tools: Specifys, Rift Code, GreenPRD & AdPulse";
const PRODUCTS_DESCRIPTION =
  "Specifys AI, Rift Code, GreenPRD, and AdPulse: spec-first PRDs, repository intelligence, visual MCP workspaces, and on-brand ad creatives.";

export const metadata: Metadata = {
  title: PRODUCTS_TITLE,
  description: PRODUCTS_DESCRIPTION,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    url: `${SITE_URL}/products`,
    title: `${PRODUCTS_TITLE} | prd.it`,
    description: PRODUCTS_DESCRIPTION,
  },
};

export default function ProductsPage() {
  const breadcrumbItems = [
    { name: "Home", url: SITE_URL },
    { name: "Products", url: `${SITE_URL}/products` },
  ];

  return (
    <>
      <JsonLd data={generateBreadcrumbSchema(breadcrumbItems)} />
      {products.map((product) => (
        <JsonLd
          key={product.id}
          data={generateSoftwareApplicationSchema(product)}
        />
      ))}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInClient>
            <div className="text-center">
              <Badge variant="outline" className="mb-4">
                Product Ecosystem
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Build Better Software,{" "}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Faster
                </span>
              </h1>
            </div>
          </FadeInClient>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-neutral-400">
            prd.it builds one product family for specification-first engineering.
            Specifys AI writes the structured PRD a coding agent has to follow
            before it edits the repo. Rift Code turns a GitHub repository into
            an architecture map for onboarding and review. GreenPRD keeps that
            spec on a visual canvas and serves it to the editor over the Model
            Context Protocol. AdPulse takes the same product context and turns
            it into on-brand ads. Essays on how the four fit together are on
            the{" "}
            <a
              href="/blog"
              className="text-indigo-300 underline underline-offset-2 hover:text-indigo-200"
            >
              prd.it blog
            </a>.
          </p>

          <div className="mt-20 space-y-24">
            {products.map((product, index) => {
              const relatedPosts = getBlogPostsForProduct(product.id, 2);
              return (
                <FadeInClient key={product.id} delay={index * 0.1}>
                  <Card className="overflow-hidden border-white/5">
                    <div className="grid md:grid-cols-2">
                      <div className="p-8 md:p-12">
                        <div className="mb-4 flex items-center justify-between gap-4">
                          <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 p-2.5">
                            <ProductIcon
                              src={product.images.icon}
                              alt={`${product.name} icon`}
                              size="lg"
                            />
                          </div>
                          <h3 className="text-end text-lg font-semibold leading-snug tracking-tight text-neutral-300 sm:text-xl">
                            {product.tagline}
                          </h3>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">
                          {product.name}
                        </h2>
                        <p className="mt-4 leading-relaxed text-neutral-400">
                          {product.description}
                        </p>

                        {relatedPosts.length > 0 ? (
                          <div className="mt-6">
                            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                              From the blog
                            </h3>
                            <ul className="space-y-2">
                              {relatedPosts.map((post) => (
                                <li key={post.slug}>
                                  <a
                                    href={`/blog/${post.slug}`}
                                    className="text-sm leading-snug text-indigo-300 underline underline-offset-2 hover:text-indigo-200"
                                  >
                                    {post.title}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}

                        <div className="mt-8 flex flex-wrap gap-3">
                          {product.url.startsWith("http") ? (
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button variant="gradient" size="lg">
                                {product.ctaLabel}{" "}
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </a>
                          ) : (
                            <Button variant="gradient" size="lg" disabled>
                              {product.ctaLabel}
                            </Button>
                          )}
                          <Link href={`/compare/${product.id === "specifys" ? "specifys-vs-notion" : product.id === "riftcode" ? "riftcode-vs-github-copilot" : product.id === "greenprd" ? "mcp-vs-langchain" : "mcp-vs-langchain"}`}>
                            <Button variant="outline" size="lg">
                              Compare <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>

                        <div className="mt-10">
                          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                            Tech Specs
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {product.techSpecs.map((spec) => (
                              <Badge
                                key={spec}
                                variant="outline"
                                className="text-xs"
                              >
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-white/5 bg-neutral-950/50 p-8 md:border-l md:border-t-0 md:p-12">
                        <div className="mb-8">
                          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                            Core Features
                          </h3>
                          <ul className="space-y-3">
                            {product.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-3 text-sm text-neutral-300"
                              >
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {product.screenshots.length > 0 && (
                          <div className="mb-8">
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                              Product Preview
                            </h3>
                            <ProductScreenshots
                              screenshots={product.screenshots}
                              productName={product.name}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </FadeInClient>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

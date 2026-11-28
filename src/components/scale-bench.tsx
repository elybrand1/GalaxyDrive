"use client";

import { scales } from "@/lib/astronomy";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ScaleBench() {
  return (
    <Tabs defaultValue={scales[0].id}>
      <TabsList
        variant="line"
        className="h-auto w-full flex-wrap justify-start gap-1 bg-transparent"
      >
        {scales.map((scale) => (
          <TabsTrigger
            key={scale.id}
            value={scale.id}
            className="h-10 px-3 font-mono text-[0.7rem] uppercase tracking-[0.12em]"
          >
            {scale.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {scales.map((scale) => (
        <TabsContent key={scale.id} value={scale.id} className="mt-6">
          <div className="rounded-[1.6rem] border border-border bg-card/75 p-6 md:p-8">
            <h3 className="font-heading text-3xl tracking-tight text-paper">
              {scale.title}
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
              {scale.lede}
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {scale.rows.map((row) => (
                <div
                  key={row.figure}
                  className="rounded-2xl border border-border bg-background/50 p-4"
                >
                  <dt className="font-heading text-2xl text-brass">{row.figure}</dt>
                  <dd className="mt-2 text-sm leading-6 text-foreground/90">
                    {row.caption}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

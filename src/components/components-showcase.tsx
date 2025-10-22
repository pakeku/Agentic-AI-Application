"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ComponentsShowcase() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Component examples</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Example of avatar + badge</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge>Pro</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src="/avatar.png" alt="Avatar" />
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">Alex Barrow</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">Product Designer</div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="ghost">Message</Button>
            <div className="flex-1" />
            <Button>Follow</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Form example</CardTitle>
            <CardDescription>Input + Button illustration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Input placeholder="Enter your email" />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Subscribe</Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

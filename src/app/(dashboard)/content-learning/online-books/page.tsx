"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function OnlineBooksPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Online Books
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage and upload e-books and reading materials for learning.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>The Fundamentals of Astrology</CardTitle>
            <CardDescription>An introductory e-book for beginners.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="book1Title">Title</Label>
              <Input id="book1Title" defaultValue="The Fundamentals of Astrology" />
            </div>
            <div>
              <Label htmlFor="book1Author">Author</Label>
              <Input id="book1Author" defaultValue="Dr. A. Sharma" />
            </div>
            <Button>Edit Book</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vastu Shastra for Modern Homes</CardTitle>
            <CardDescription>Practical guide for contemporary living spaces.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="book2Title">Title</Label>
              <Input id="book2Title" defaultValue="Vastu Shastra for Modern Homes" />
            </div>
            <div>
              <Label htmlFor="book2Author">Author</Label>
              <Input id="book2Author" defaultValue="Priya Vastu Expert" />
            </div>
            <Button>Edit Book</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upload New Book</CardTitle>
            <CardDescription>Add a new e-book to the library.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newBookTitle">Book Title</Label>
              <Input id="newBookTitle" placeholder="e.g., Advanced Planetary Readings" />
            </div>
            <div>
              <Label htmlFor="newBookAuthor">Author</Label>
              <Input id="newBookAuthor" placeholder="e.g., Jane Doe" />
            </div>
            <div>
              <Label htmlFor="newBookFile">Book File (PDF)</Label>
              <Input id="newBookFile" type="file" />
            </div>
            <Button>Upload Book</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

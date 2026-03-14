"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function VideoLessonsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Video Lessons
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage and upload video content for learning modules.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Introduction to Astrology</CardTitle>
            <CardDescription>Beginner-level video lesson.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="video1Title">Title</Label>
              <Input id="video1Title" defaultValue="Introduction to Astrology" />
            </div>
            <div>
              <Label htmlFor="video1Url">Video URL</Label>
              <Input id="video1Url" defaultValue="https://example.com/video1.mp4" />
            </div>
            <Button>Edit Lesson</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pooja Vidhi Basics</CardTitle>
            <CardDescription>Step-by-step guide for basic poojas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="video2Title">Title</Label>
              <Input id="video2Title" defaultValue="Pooja Vidhi Basics" />
            </div>
            <div>
              <Label htmlFor="video2Url">Video URL</Label>
              <Input id="video2Url" defaultValue="https://example.com/video2.mp4" />
            </div>
            <Button>Edit Lesson</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upload New Video Lesson</CardTitle>
            <CardDescription>Add a new video to the learning library.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newVideoTitle">Lesson Title</Label>
              <Input id="newVideoTitle" placeholder="e.g., Advanced Vastu Principles" />
            </div>
            <div>
              <Label htmlFor="newVideoFile">Video File</Label>
              <Input id="newVideoFile" type="file" />
            </div>
            <Button>Upload Video</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

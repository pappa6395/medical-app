"use client";
 
import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link";
import { ExternalLink } from "lucide-react";


import SortableColumn from "@/components/dataTableColumns/SortableColumn";
import DateColumn from "@/components/dataTableColumns/DateColumn";
import ActionColumn from "@/components/dataTableColumns/Actions";
import { IBlog } from "@/utils/types";
import ImageColumn from "@/components/dataTableColumns/ImageColumn";


export const columns: ColumnDef<IBlog>[] = [
  {
    accessorKey: "imageUrl",
    header: ({ column }) => {
      return (
        <p>Image</p>
      )
    },
    cell: ({ row }) => {
      return (
        <div className="">
          <ImageColumn row={row} accessorKey={"imageUrl"} />
        </div>
      )
    },
  },
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <div className="hidden sm:block">
          <SortableColumn column={column} title="Title" />
        </div>
      )
    },
    cell: ({ row }) => {
      const blog = row.original;
      return (
        <p className="hidden sm:block">{blog.title}</p>
      )
    },
  },
  {
    accessorKey: "category",
    header: "Blog Category",
    cell: ({ row }) => {
      const blog = row.original;
      return (
        <div className="w-[80px] sm:w-full">
          <h2 className="text-wrap">{blog.category.title}</h2>
        </div>
      )
    },
  },
  {
    accessorKey: "description",
    header: "View Blog",
    cell: ({ row }) => {
      const blog = row.original;
      return (
        <div className="">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="text-xs" variant="outline">
                View
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[300px] sm:w-auto flex flex-col mr-2">
              <DialogHeader>
                <DialogTitle className="pt-2">Blog: {blog.title}</DialogTitle>
                <DialogDescription className="py-4">
                  {blog.summary}
                  <Link
                    target="_blank"
                    href={`/blogs/${blog.slug}`}
                    className="flex items-center gap-2 py-2"
                    >
                    <ExternalLink className="text-blue-500"/>
                    <span className="font-semibold">View</span>to{" "} Blog Details
                  </Link>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      )
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => {
      return (
        <div className="hidden sm:block">
          <SortableColumn column={column} title="Date created" />
        </div>
      )
    },
    cell: ({ row }) => {
      return (
        <div className="hidden sm:block">
          <DateColumn row={row} accessorKey="createdAt" />
        </div>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const blog = row.original;
      return (
        <ActionColumn
          row={row}
          model="blog"
          editEndpoint={`blogs/update/${blog.id}`}
          id={blog.id}
        />
      );
    },
  },
];
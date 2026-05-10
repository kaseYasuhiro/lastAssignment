<?php

namespace App\Http\Controllers;

use App\Models\Blogs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BlogsController extends Controller
{
    public function fetchAllBlog(Request $request)
    {
        $blogs = Blogs::get();
        return response()->json($blogs);
    }

    public function getBlog($id)
    {
        $blogs = Blogs::where('id', $id)->first();
        return response()->json($blogs);
    }

    public function createBlog(Request $request)
    {
        $user_id = $request->user()->id;

        $request->validate([
            'title' => ['required'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png'],
            'description' => ['required'],
        ]);

        $image_url = $request->file('image')->store('blogs', 'public');

        Blogs::create([
            'user_id' => $user_id,
            'title' => $request->title,
            'image' => $image_url,
            'description' => $request->description
        ]);

        return response()->json([
            'message' => 'Blog created successfully!'
        ], 200);
    }

    public function updateBlog(Request $request, $id)
    {
        $blog = Blogs::where('id', $id)->first();

        if (!$blog) {
            return response()->json([
                'message' => 'Blog Not Found'
            ], 404);
        }

         $request->validate([
            'title' => ['required', 'string'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png'],
            'description' => ['required', 'string'],
        ]);

        if ($request->hasFile('image')) {
            Storage::disk('public')->delete($blog->image);

            $image_url = $request->file('image')->store('blogs', 'public');

            $blog->update([
                'image' => $image_url
            ]);
        }

        $blog->update([
            'title' => $request->title,
            'description' => $request->description
        ]);

        return response()->json([
            'message' => 'Blog Updated Successfully'
        ], 200);
    }

    public function deleteBlog($id)
    {
        $blog = Blogs::where('id', $id)->first();
        $blog->delete();
        return response()->json([
            'message' => 'Blog Deleted Successfully'
        ], 200);
    }

   

    
}

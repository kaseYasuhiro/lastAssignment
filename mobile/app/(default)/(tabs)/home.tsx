import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { FontAwesome5 } from "@expo/vector-icons";
import { useAuth } from "@/contexts/auth-context";
import { router } from "expo-router";

type BlogProps = {
  id: number;
  user_id: number;
  title: string;
  description: string;
  image: string;
  created_at: string;
};

export default function Home() {
  const { user } = useAuth();

  const [blogs, setBlogs] = useState<BlogProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get(
        "http://127.0.0.1:8000/api/fetchAllBlog"
      );
      setBlogs(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id: number) => {
    try {
      await axios.post(
        `http://127.0.0.1:8000/api/delete/blog/${id}`
      );

      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const updateBlog = (blog: BlogProps) => {
    router.push({
      pathname: "/[id]",
      params: {
        id: blog.id,
        title: blog.title,
        description: blog.description,
        image: blog.image,
      },
    });
  };

  const goToProfile = () => {
    router.push("/profile");
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-14 pb-6">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-3xl font-bold text-gray-800">
              BlogSpace
            </Text>
            <Text className="text-gray-500">
              Welcome, {user?.name}
            </Text>
          </View>
          
          {/* Profile Button */}
          <TouchableOpacity
            onPress={goToProfile}
            className="w-12 h-12 bg-lime-100 rounded-full items-center justify-center"
          >
            <FontAwesome5 name="user" size={20} color="#84CC16" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View className="p-4">
        {loading ? (
          <ActivityIndicator size="large" color="#84CC16" />
        ) : (
          blogs.map((blog) => (
            <View
              key={blog.id}
              className="bg-white rounded-xl mb-4 overflow-hidden"
            >
              {blog.image && (
                <Image
                  source={{
                    uri: `http://127.0.0.1:8000/storage/${blog.image}`,
                  }}
                  className="w-full h-52"
                />
              )}

              <View className="p-4">
                <Text className="text-xl font-bold text-gray-800">
                  {blog.title}
                </Text>

                <Text className="text-gray-600 mt-2">
                  {blog.description}
                </Text>

                {/* Buttons */}
                <View className="flex-row gap-3 mt-4">
                  <TouchableOpacity
                    onPress={() => updateBlog(blog)}
                    className="flex-1 h-11 bg-lime-500 rounded-lg items-center justify-center flex-row"
                  >
                    <FontAwesome5 name="edit" size={14} color="white" />
                    <Text className="text-white ml-2 font-semibold">
                      Update
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => deleteBlog(blog.id)}
                    className="flex-1 h-11 bg-red-500 rounded-lg items-center justify-center flex-row"
                  >
                    <FontAwesome5 name="trash" size={14} color="white" />
                    <Text className="text-white ml-2 font-semibold">
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}
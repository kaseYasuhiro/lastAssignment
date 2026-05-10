import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type BlogType = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export default function Product() {
  const [image, setImage] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<any>([]);
  const [message, setMessage] = useState("");
  const { id } = useLocalSearchParams();
  const [blogs, setBlogs] = useState<BlogType>();

  useEffect(() => {
    const getBlog = async () => {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/blog/${id}`
      );
      setBlogs(response.data);
    };
    getBlog();
  }, [id]);

  useEffect(() => {
    if (blogs) {
      setTitle(blogs.title);
      setDescription(blogs.description);

    }
  }, [blogs]);

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required."
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        `http://127.0.0.1:8000/api/update/blog/${id}`,
        { title, description, image: image?.file },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setMessage(response.data.message);
    } catch (error: any) {
      setErrors(error.response.data.errors);
    }
  };

  return (
    <ScrollView className="flex-1 bg-blue-50 px-6 pt-10">

      {/* Title */}
      <Text className="text-3xl font-bold text-blue-600 mb-6">
        Edit Product
      </Text>

      {message && (
        <Text className="bg-blue-500 text-white p-3 rounded-lg mb-4">
          {message}
        </Text>
      )}

      {/* Card */}
      <View className="bg-white p-6 rounded-2xl shadow-md">

        {/* Name */}
        <Text className="text-gray-700 mb-1">Product Name</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Enter Blog Title"
          className="border border-gray-300 rounded-lg h-12 px-4 mb-2"
        />
        {errors.name && (
          <Text className="text-red-500 mb-2">{errors.name[0]}</Text>
        )}

        {/* Description */}
        <Text className="text-gray-700 mt-3 mb-1">Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Enter description"
          className="border border-gray-300 rounded-lg h-12 px-4 mb-2"
        />
        {errors.description && (
          <Text className="text-red-500 mb-2">{errors.description[0]}</Text>
        )}

        {/* Browse Image Button */}
        <TouchableOpacity
          onPress={pickImage}
          className="bg-blue-500 h-12 rounded-lg justify-center items-center mt-4"
        >
          <Text className="text-white font-semibold">Browse Image</Text>
        </TouchableOpacity>

        {errors.image && (
          <Text className="text-red-500 mt-2">{errors.image[0]}</Text>
        )}

        {/* Image Preview */}
        <Image
          className="h-44 rounded-xl mt-4"
          resizeMode="cover"
          source={{
            uri: image?.uri
              ? image.uri
              : `http://127.0.0.1:8000/storage/${blogs?.image}`,
          }}
        />

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          className="bg-blue-600 h-12 rounded-lg justify-center items-center mt-6"
        >
          <Text className="text-white font-bold">Update Blog</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}
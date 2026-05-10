import { useAuth } from "@/contexts/auth-context";
import { Link } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { FontAwesome5 } from "@expo/vector-icons";

export default function Register() {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [image, setImage] = useState<any>(null);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow access to your gallery."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleRegister = async () => {
    setGeneralError(null);
    setErrors({});

    if (!name || !email || !password || !passwordConfirmation) {
      setGeneralError("Please fill in all required fields.");
      return;
    }

    if (password !== passwordConfirmation) {
      setGeneralError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        image: image?.file,
      });

      setGeneralError(null);
      setErrors({});
    } catch (err: any) {
      if (err.response?.status === 422) {
        const responseData = err.response.data;

        if (responseData.errors) {
          setErrors(responseData.errors);
        } else if (responseData.message) {
          setGeneralError(responseData.message);
        }
      } else {
        setGeneralError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center p-6">
        <View className="w-full max-w-sm mt-8">
          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 rounded-full bg-lime-500 items-center justify-center mb-4">
              <Text className="text-white text-4xl font-bold">B</Text>
            </View>

            <Text className="text-3xl font-bold text-gray-800">
              Create Account
            </Text>

            <Text className="text-gray-500 mt-2">
              Join our community today
            </Text>
          </View>

          {/* General Error */}
          {generalError && (
            <View className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <Text className="text-red-500 text-center text-sm">
                {generalError}
              </Text>
            </View>
          )}

          {/* Name */}
          <View className="mb-4">
            <Text className="text-gray-700 font-medium mb-2">
              Full Name
            </Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              placeholderTextColor="#9CA3AF"
              className="h-12 px-4 border border-gray-200 rounded-lg bg-gray-50"
            />

            {errors.name && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.name[0]}
              </Text>
            )}
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-gray-700 font-medium mb-2">
              Email Address
            </Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              keyboardType="email-address"
              className="h-12 px-4 border border-gray-200 rounded-lg bg-gray-50"
            />

            {errors.email && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.email[0]}
              </Text>
            )}
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-gray-700 font-medium mb-2">
              Password
            </Text>

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              className="h-12 px-4 border border-gray-200 rounded-lg bg-gray-50"
            />

            {errors.password && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.password[0]}
              </Text>
            )}
          </View>

          {/* Confirm Password */}
          <View className="mb-4">
            <Text className="text-gray-700 font-medium mb-2">
              Confirm Password
            </Text>

            <TextInput
              value={passwordConfirmation}
              onChangeText={setPasswordConfirmation}
              placeholder="Confirm your password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              className="h-12 px-4 border border-gray-200 rounded-lg bg-gray-50"
            />
          </View>

          {/* Image Picker */}
          <View className="mb-4">
            <Text className="text-gray-700 font-medium mb-2">
              Profile Picture (Optional)
            </Text>

            <TouchableOpacity
              onPress={pickImage}
              className="h-12 border border-gray-200 rounded-lg bg-gray-50 flex-row items-center justify-center gap-2"
            >
              <FontAwesome5
                name="image"
                size={18}
                color="#84CC16"
              />

              <Text className="text-gray-600">
                Choose Profile Picture
              </Text>
            </TouchableOpacity>
          </View>

          {/* Preview */}
          {image && (
            <View className="items-center mb-6">
              <Image
                source={{ uri: image.uri }}
                className="w-32 h-32 rounded-full"
              />

              <TouchableOpacity
                onPress={() => setImage(null)}
                className="mt-2"
              >
                <Text className="text-red-500 text-sm">
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Register Button */}
          <TouchableOpacity
            onPress={handleRegister}
            disabled={loading}
            className="h-12 rounded-lg bg-lime-500 items-center justify-center"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-lg">
                Create Account
              </Text>
            )}
          </TouchableOpacity>

          {/* Back to Login */}
          <Link href="/login" asChild>
            <TouchableOpacity className="mt-4 h-12 rounded-lg border border-lime-500 items-center justify-center">
              <Text className="text-lime-500 font-bold text-lg">
                Back to Login
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}
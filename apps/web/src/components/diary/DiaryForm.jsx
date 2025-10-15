import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { X, Upload, Smile, Meh, Frown, SmilePlus, Angry } from "lucide-react";
import { motion } from "framer-motion";
import { entity } from "@/entities/entity";

const moodOptions = [
  { value: "great", label: "최고", icon: SmilePlus, color: "text-emerald-500" },
  { value: "good", label: "좋음", icon: Smile, color: "text-blue-500" },
  { value: "okay", label: "보통", icon: Meh, color: "text-gray-500" },
  { value: "bad", label: "안좋음", icon: Frown, color: "text-orange-500" },
  { value: "terrible", label: "최악", icon: Angry, color: "text-red-500" },
];

export default function DiaryForm({ entry, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    entry || {
      title: "",
      content: "",
      date: new Date().toISOString().split("T")[0],
      mood: "good",
      images: [],
      tags: [],
    }
  );
  const [uploading, setUploading] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);

    try {
      const uploadPromises = files.map((file) => entity.integrations.Core.UploadFile({ file }));
      const results = await Promise.all(uploadPromises);
      const imageUrls = results.map((r) => r.file_url);

      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images || []), ...imageUrls],
      }));
    } catch (error) {
      console.error("Error uploading images:", error);
    }

    setUploading(false);
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const removeTag = (tag) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-8"
    >
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-pink-50 to-rose-50 border-b">
          <CardTitle className="text-xl">{entry ? "일기 수정" : "새 일기 작성"}</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">제목</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="오늘의 제목"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">날짜</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>기분</Label>
              <div className="grid grid-cols-5 gap-3">
                {moodOptions.map(({ value, label, icon: Icon, color }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFormData({ ...formData, mood: value })}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      formData.mood === value
                        ? "border-pink-500 bg-pink-50 shadow-md"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
                    <p className="text-xs font-medium text-gray-700">{label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">내용</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="오늘 하루는 어땠나요?"
                className="min-h-48"
                required
              />
            </div>

            <div className="space-y-3">
              <Label>사진</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-pink-300 transition-colors">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                  disabled={uploading}
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {uploading ? "업로드 중..." : "클릭하여 사진 추가"}
                  </p>
                </label>
              </div>

              {formData.images?.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {formData.images.map((url, index) => (
                    <div key={index} className="relative group">
                      <img src={url} alt="" className="w-full h-32 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Label>태그</Label>
              <div className="flex gap-2">
                <Input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                  placeholder="태그 입력 후 엔터"
                />
                <Button type="button" onClick={addTag} variant="outline">
                  추가
                </Button>
              </div>
              {formData.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm flex items-center gap-2"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:text-pink-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end gap-3 border-t bg-gray-50">
          <Button type="button" variant="outline" onClick={onCancel}>
            취소
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
          >
            {entry ? "수정" : "저장"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

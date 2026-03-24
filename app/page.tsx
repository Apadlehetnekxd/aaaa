"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Download, RotateCcw } from "lucide-react"
import Script from "next/script"

declare global {
  interface Window {
    puter: {
      ai: {
        txt2img: (prompt: string, options?: { model?: string }) => Promise<HTMLImageElement>
      }
    }
  }
}

export default function Home() {
  const [prompt, setPrompt] = useState("")
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const [showImage, setShowImage] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const generateImage = async () => {
    if (!prompt.trim()) return

    if (!window.puter?.ai) {
      setError("AI service is loading. Please wait a moment and try again.")
      return
    }

    setIsLoading(true)
    setError(null)
    setShowImage(false)

    try {
      const imageElement = await window.puter.ai.txt2img(prompt, { model: "gpt-image-1.5" })
      setImageUrl(imageElement.src)
      setTimeout(() => setShowImage(true), 100)
    } catch (err) {
      setError("Something went wrong. Please try again.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const downloadImage = () => {
    if (!imageUrl) return
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = `ai-generated-${Date.now()}.png`
    link.click()
  }

  const resetGenerator = () => {
    setImageUrl(null)
    setShowImage(false)
    setPrompt("")
    setError(null)
  }

  const showInput = !imageUrl && !isLoading

  return (
    <>
      <Script 
        src="https://js.puter.io/v2/" 
        strategy="beforeInteractive"
      />
      <main className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Header - Always visible with animation */}
      <div
        className={`text-center mb-12 transition-all duration-1000 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        <h1
          className={`text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 transition-all duration-1000 delay-300 ${
            mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <span className="inline-block animate-pulse">Welcome</span>
        </h1>
        <p
          className={`text-lg md:text-xl text-white/60 max-w-md mx-auto transition-all duration-1000 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          Describe your vision. Let AI create it.
        </p>
      </div>

      {/* Input Section - Animated fade in/out */}
      <div
        className={`w-full max-w-xl transition-all duration-700 ease-out ${
          showInput
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-10 pointer-events-none absolute"
        }`}
        style={{ transitionDelay: mounted ? "700ms" : "0ms" }}
      >
        <div className="space-y-6">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-white/20 via-white/10 to-white/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Textarea
              placeholder="A futuristic city at night with neon lights..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="relative min-h-[140px] resize-none bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-all duration-300 rounded-lg"
            />
          </div>
          <Button
            onClick={generateImage}
            disabled={isLoading || !prompt.trim()}
            className="w-full bg-white text-black hover:bg-white/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:hover:scale-100"
            size="lg"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Generate Image
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
          <div className="relative">
            <div className="w-20 h-20 border-2 border-white/20 rounded-full animate-spin" />
            <div className="absolute inset-0 w-20 h-20 border-t-2 border-white rounded-full animate-spin" />
          </div>
          <p className="text-white/60 animate-pulse">Creating your image...</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="text-red-400 text-sm mb-4 text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
          {error}
        </div>
      )}

      {/* Image Display - Animated reveal */}
      {imageUrl && !isLoading && (
        <div
          className={`w-full max-w-2xl transition-all duration-1000 ease-out ${
            showImage ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-10"
          }`}
        >
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <img
                src={imageUrl}
                alt="AI generated image"
                className="w-full h-auto object-contain animate-in zoom-in-95 duration-700"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div
            className={`flex gap-4 justify-center mt-8 transition-all duration-700 delay-300 ${
              showImage ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <Button
              onClick={downloadImage}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
            <Button
              onClick={resetGenerator}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Create Another
            </Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        className={`mt-16 text-center text-xs text-white/30 transition-all duration-1000 delay-1000 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      >
        Powered by puter.ai
      </footer>
    </main>
    </>
  )
}

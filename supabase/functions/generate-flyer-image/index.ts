
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { prompt, width = 768, height = 1024 } = await req.json()
    
    const HUGGINGFACE_API_KEY = Deno.env.get('HUGGINGFACE_API_KEY')
    if (!HUGGINGFACE_API_KEY) {
      console.error('HUGGINGFACE_API_KEY is not set')
      throw new Error('HUGGINGFACE_API_KEY is not configured')
    }

    console.log('Generating image with prompt:', prompt)
    console.log('Using dimensions:', width, 'x', height)

    const response = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
      {
        headers: {
          "Authorization": `Bearer ${HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            width,
            height,
            negative_prompt: "blurry, lowres, text, watermark, logo, signature, username, low quality, worst quality, poor quality",
            guidance_scale: 7.5,
            num_inference_steps: 30,
          },
        }),
      }
    )

    console.log('Hugging Face API response status:', response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Hugging Face API error:', errorText)
      throw new Error(`Hugging Face API error: ${response.status} - ${errorText}`)
    }

    const imageBuffer = await response.arrayBuffer()
    console.log('Image generated successfully, size:', imageBuffer.byteLength, 'bytes')
    
    const base64Image = btoa(String.fromCharCode(...new Uint8Array(imageBuffer)))
    
    return new Response(
      JSON.stringify({ 
        success: true,
        image: `data:image/png;base64,${base64Image}` 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  } catch (error) {
    console.error('Error generating image:', error)
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message || 'Unknown error occurred'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})

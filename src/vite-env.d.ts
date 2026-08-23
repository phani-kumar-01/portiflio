/// <reference types="vite/client" />

// Allow CSS imports
declare module '*.css' {
  const content: Record<string, string>
  export default content
}

// Allow image/font imports
declare module '*.svg' {
  const content: string
  export default content
}

declare module '*.png' {
  const content: string
  export default content
}

declare module '*.jpg' {
  const content: string
  export default content
}

declare module '*.glb' {
  const content: string
  export default content
}

declare module '*.gltf' {
  const content: string
  export default content
}

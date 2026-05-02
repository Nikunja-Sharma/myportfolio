# Utils Setup for React Vite

## Installed Dependencies

### Utility Dependencies
```bash
npm i motion clsx tailwind-merge
```

- **motion**: Animation library for React
- **clsx**: Utility for constructing className strings conditionally
- **tailwind-merge**: Merge Tailwind CSS classes without style conflicts

### Component Dependencies
```bash
npm i @radix-ui/react-hover-card qss
```

- **@radix-ui/react-hover-card**: Accessible hover card component
- **qss**: Lightweight query string parser

## Created Files

### `lib/utils.ts`
Utility function for merging Tailwind CSS classes:

```typescript
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Usage:**
```typescript
import { cn } from "@lib/utils";

// Merge classes conditionally
const className = cn(
  "base-class",
  isActive && "active-class",
  "hover:bg-primary"
);
```

## Vite Configuration Updates

### Added Microlink API Proxy
Since Vite doesn't have Next.js's Image component with domain configuration, we've added a proxy for Microlink API:

```typescript
server: {
  proxy: {
    '/api/microlink': {
      target: 'https://api.microlink.io',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api\/microlink/, ''),
    }
  }
}
```

**Usage in components:**
```typescript
// Instead of: https://api.microlink.io/...
// Use: /api/microlink/...
<img src="/api/microlink/screenshot?url=example.com" alt="Preview" />
```

### Added Path Alias
```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, '.'),
    '@lib': path.resolve(__dirname, './lib'),
  }
}
```

**Usage:**
```typescript
// Import from lib directory
import { cn } from "@lib/utils";

// Import from root
import { SOCIAL_MEDIA_LINKS } from "@/constants";
```

## Notes

- The `cn()` utility is essential for conditional Tailwind class merging
- Microlink proxy helps avoid CORS issues when fetching external images
- All path aliases are configured in both `vite.config.ts` and `tsconfig.json`
- For production builds, consider using a CDN or proper image optimization service

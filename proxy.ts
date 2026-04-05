import { authkitProxy } from "@workos-inc/authkit-nextjs"

export const proxy = authkitProxy({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/api/public"],
  },
})

export const config = {
  matcher: ["/", "/dashboard/:path*", "/settings/:path*", "/api/public"],
}
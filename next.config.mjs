/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Não fazemos Cercon: a página antiga leva para o alvará de funcionamento
      {
        source: "/cercon-corpo-de-bombeiros-goiania",
        destination: "/alvara-de-funcionamento-goiania",
        permanent: true,
      },
    ]
  },
  allowedDevOrigins: ["vm-7z23bx1a31ydeecu4zc271a4.vusercontent.net"],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
import { Facebook, Instagram, MapPin } from "lucide-react"
import { FaTiktok } from "react-icons/fa"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#1d0f16] text-white pt-8 pb-24 md:pb-8">
      <div className="container mx-auto px-6 md:pr-24">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-center">
          <div className="mb-4 md:mb-0">
            <p>&copy; {new Date().getFullYear()} Tauro&apos;s. Todos los derechos reservados.</p>
          </div>
          <div className="flex space-x-4 mb-4 md:mb-0">
            <Link href="https://www.facebook.com/profile.php?id=61558870372440" aria-label="Facebook" target="_blank" className="hover:text-red-500">
              <Facebook size={24} />
            </Link>
            <Link href="https://www.instagram.com/tauroseventos/" aria-label="Instagram" target="_blank" className="hover:text-red-500">
              <Instagram size={24} />
            </Link>
            <Link href="https://www.tiktok.com/@tauros.eventos?_t=ZM-8tQylBh1nwj&_r=1" aria-label="TikTok" target="_blank" className="hover:text-red-500">
              <FaTiktok size={24} /> 
            </Link>
          </div>
          <div className="flex items-center">
            <MapPin size={24} className="mr-2" />
            <p>Av. Valentín Vergara 3497, Ranelagh, Argentina</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
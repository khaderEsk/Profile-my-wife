import Link from "next/link"
import { FaGithub, FaLinkedinIn, FaFacebookF, FaTwitter, FaGoogleDrive } from "react-icons/fa"

interface SocialsProps {
    containerStyles?: string
    iconStyles?: string
}

const socials = [
    // { icon: <FaGithub />, path: 'https://github.com/RawanAbokhazem123' },
    { icon: <FaLinkedinIn />, path: 'https://www.linkedin.com/in/rawan-abo-khazem-836896401?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { icon: <FaGoogleDrive />, path: 'https://drive.google.com/drive/?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto&pli=1' },
    // { icon: <FaTwitter />, path: '/' }
]

const Socials: React.FC<SocialsProps> = ({ containerStyles = "", iconStyles = "" }) => {
    return (
        <div className={containerStyles}>
            {socials.map((item, index) => {
                return <Link
                    key={index}
                    href={item.path}
                    className={iconStyles}>
                    {item.icon}
                </Link>
            })}
        </div>
    )
}

export default Socials
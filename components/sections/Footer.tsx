import Image from "next/image";
import Icon from "../icons/Icon";
import Link from "next/link";
import Newsletter from "../others/Newsletter";

const social = [
  {
    path: "/",
    icon: "/image/social.png",
  },
  {
    path: "/",
    icon: "/image/social (1).png",
  },
  {
    path: "/",
    icon: "/image/social (2).png",
  },
  {
    path: "/",
    icon: "/image/social (3).png",
  },
  {
    path: "/",
    icon: "/image/social (4).png",
  },
];

const contact = [
  {
    name: "3517 W. Gray St. Utica, Pennsylvania 57867",
    path: "/",
    icon: <Icon name="location" />,
  },
  {
    name: "(480) 555-0103",
    path: "/",
    icon: <Icon name="phone" />,
  },
  {
    name: "M.Alyaqout@4house.Co",
    path: "/",
    icon: <Icon name="email" />,
  },
  {
    name: "Sun - Sat / 10:00 AM - 8:00 PM",
    path: "/",
    icon: <Icon name="clock" />,
  },
];

const menus = [
  {
    name: "About us",
    path: "/",
  },
  {
    name: "Contact Us",
    path: "/",
  },
  {
    name: "Our Menu",
    path: "/",
  },
  {
    name: "Team",
    path: "/",
  },
  {
    name: "FAQ",
    path: "/",
  },
];

const instagram = [
  "/image/instagram.png",
  "/image/insta (5).png",
  "/image/insta.png",
  "/image/insta (3).png",
  "/image/insta (2).png",
  "/image/insta (1).png",
];

const policies = [
  {
    name: "Privacy Policy",
    path: "/",
  },
  {
    name: "Terms & Conditions",
    path: "/",
  },
  {
    name: "Cookie Policy",
    path: "/",
  },
]

export default function Footer() {
  return (
    <footer className="footer_section">
      <div className="container">
        <div className="top_content">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-3">
              <div className="newslatter_box">
                <h2 className="title">RESTAURANT</h2>
                <div className="rte text">
                  <p>Subscribe our newsletter and get discount 25%off</p>
                </div>

                <Newsletter />

                <ul className="social">
                  {social.map((item, index) => (
                    <li key={index}>
                      <Link href={item.path}>
                        <div className="imgbox">
                          <Image
                            src={item.icon}
                            alt=""
                            height={24}
                            width={24}
                          />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <div className="contact_box">
                <h2 className="footer_title">Contact us</h2>

                <ul className="contact_list">
                  {contact.map((item, index) => (
                    <li key={index}>
                      <Link href={item.path}>
                        <div className="icon_box">{item.icon}</div>
                        <p>{item.name}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-12 md:col-span-2">
              <div className="menu_box">
                <h2 className="footer_title">Links</h2>

                <ul className="menu_list">
                  {menus.map((item, index) => (
                    <li key={index}>
                      <Link href={item.path}>{item.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-12 md:col-span-3">
              <div className="insta_box">
                <h2 className="footer_title">Instagram Gallery</h2>

                <ul className="insta_list">
                  {instagram.map((item, index) => (
                    <li key={index}>
                      <Link href="/">
                        <div className="imgbox">
                          <Image src={item} alt="" height={200} width={200} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bottom_content">
        <div className="container">
          <p className="copyright">Copyright © 2025. All rights reserved</p>

          <ul className="policies">
            {policies.map((item, index)=>(
              <li key={index}>
                <Link href={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

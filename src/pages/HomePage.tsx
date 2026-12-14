import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Wigan Carpets Limited"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Transform Your Home with Wigan Carpets Limited"
          description="Professional installation and top-quality flooring solutions for homes and businesses. Let's make your floors look their best."
          primaryButton={{
            text: "Get an Estimate",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/modern-living-room-interior-design_23-2150794720.jpg"
          imageAlt="close up of hardwood floor installation"
          introDelay={1.7}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Recent Installations"
          hoverLabel="View details"
          button={{
            text: "Get a quote",
            href: "#contact"
          }}
          items={[
            {
              title: "Oak Hardwood Flooring",
              imageSrc: "https://img.b2bpic.net/free-photo/white-oak-planks-patterned_53876-94560.jpg",
              imageAlt: "White oak planks patterned",
              href: "#contact"
            },
            {
              title: "Staircase Carpet Runner",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797259642176-c3qu6o0o.png?_wi=1",
              imageAlt: "Staircase carpet runner installation",
              href: "#contact"
            },
            {
              title: "Luxury Vinyl Tile Fit",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-putting-up-decorative-vinyls_23-2149683496.jpg",
              imageAlt: "installing decorative vinyl flooring",
              href: "#contact"
            },
            {
              title: "Laminate Lounge Floor",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797264963305-bor0kzyx.png?_wi=1",
              imageAlt: "Laminate lounge floor installation",
              href: "#contact"
            },
            {
              title: "Plush Bedroom Carpet",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797265075461-v3ui8nba.png?_wi=1",
              imageAlt: "Plush luxury bedroom carpet installation",
              href: "#contact"
            },
            {
              title: "Herringbone Wood Finish",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-scandinavian-living-room-with-design-mint-sofa-furnitures-mock-up-poster-map-plants-eleg_1258-152156.jpg",
              imageAlt: "Stylish scandinavian living room with design mint sofa furnitures mock up poster map plants and eleg",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Our Commitment"
          title="At Wigan Carpets Limited, we deliver premium carpets, luxury vinyl, and hardwood installations tailored to your home with unmatched precision and care."
          button={{
            text: "View Our Services",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/herringbone-parquet-flooring-texture_23-2151997096.jpg"
          imageAlt="Herringbone parquet flooring texture"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Our Core Services"
          linkText="Get Free Quote"
          items={[
            {
              title: "Stair Runners",
              description: "Custom fitted stair runners tailored for your hallway and stairs.",
              facts: [
                "Bespoke runner widths & designs",
                "Precision edge stitching & rods",
                "Expert non-slip fitting"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797259642176-c3qu6o0o.png?_wi=2",
              imageAlt: "Stair runner carpet installation",
              href: "#contact"
            },
            {
              title: "Luxury Carpets",
              description: "Soft, comfortable carpeting for a cozy home.",
              facts: [
                "Stain resistant wool blends",
                "Free measuring and estimates",
                "Underlay fitting included"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797265075461-v3ui8nba.png?_wi=2",
              imageAlt: "Luxury carpet installation",
              href: "#contact"
            },
            {
              title: "Luxury Vinyl",
              description: "Waterproof flooring built for modern rooms.",
              facts: [
                "100% waterproof protection",
                "Scratch resistant finish",
                "Great for kitchens and baths"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-pine-wood-floor_1127-14.jpg",
              imageAlt: "beautiful pine wood floor",
              href: "#contact"
            },
            {
              title: "Laminate Floors",
              description: "Affordable and stylish option for busy homes.",
              facts: [
                "Durable impact resistance",
                "Wide range of realistic wood",
                "Quick clean fitting service"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797264963305-bor0kzyx.png?_wi=2",
              imageAlt: "Laminate flooring installation",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="Trusted by Wigan Homeowners"
          description="Read how our professional floor fitters transformed homes across the Wigan area."
          items={[
            {
              name: "Hannah Bennett",
              role: "Homeowner, Standish",
              quote: "Wigan Carpets Limited did an amazing job on our new living room floor. Quick, clean, and looks fantastic!",
              imageSrc: "https://img.b2bpic.net/free-photo/young-redhead-woman-talking-smartphone-drinking-coffee-new-home_839833-22819.jpg",
              imageAlt: "Young redhead woman talking on the smartphone drinking coffee at new home"
            },
            {
              name: "Connor Webb",
              role: "Homeowner, Wigan",
              quote: "The luxury vinyl tile fitting in our kitchen was flawless. Friendly team and top quality workmanship throughout.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-african-man-living-room_329181-20122.jpg",
              imageAlt: "Portrait of smiling African man in living room"
            },
            {
              name: "Holly Price",
              role: "Homeowner, Leigh",
              quote: "We had stair runner carpets fitted last week. Precision installation and very polite fitters. Highly recommended!",
              imageSrc: "https://img.b2bpic.net/free-photo/young-girl-floral-dress-looking-surprised-showing-index-finger-having-new-idea-smiling-cheerfully-sitting-couch-light-living-room_141793-102044.jpg",
              imageAlt: "Young girl in floral dress looking surprised showing index finger having new idea smiling cheerfully sitting on a couch in light living room"
            },
            {
              name: "Liam Carter",
              role: "Homeowner, Orrell",
              quote: "Superb hardwood flooring job in our hallway. The initial advice and final finish were exceptional.",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-man-pouring-tea-front-view_23-2148422306.jpg",
              imageAlt: "Handsome man pouring tea front view"
            },
            {
              name: "Grace Hayes",
              role: "Homeowner, Ashton",
              quote: "Great selection of carpets and seamless fitting from start to finish. Our bedroom feels so cozy now.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-beautiful-woman-home-drinking-coffee-enjoys-delicious-taste-freshly-brewed_1258-202522.jpg",
              imageAlt: "Portrait of smiling beautiful woman at home drinking coffee enjoys delicious taste of freshly brewed"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Common Questions"
          title="Need Help Deciding?"
          description="We are here to answer all your flooring-related questions."
          button={{
            text: "Get a quote",
            href: "#contact"
          }}
          items={[
            {
              title: "Do you offer free estimates?",
              description: "Yes, we provide completely free, no-obligation estimates and home measuring appointments for all domestic and commercial projects across Wigan."
            },
            {
              title: "What local areas do you cover?",
              description: "We serve Wigan and all surrounding towns, including Leigh, Ashton-in-Makerfield, Skelmersdale, Standish, and St Helens."
            },
            {
              title: "How long does a typical installation take?",
              description: "Most residential rooms are completed in a single day. Larger multi-room or luxury vinyl tile projects typically take two to three days."
            },
            {
              title: "Do you supply and fit all types of flooring?",
              description: "Yes, we supply and expertly install high-quality carpets, laminate, and luxury vinyl tiles for homes and offices."
            },
            {
              title: "Can your team help move existing furniture?",
              description: "Yes, we can arrange to move heavy furniture and clear old floor coverings prior to fitting your new flooring."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Request a Free Quote"
          address="70-72 Warrington Road, Abram, Wigan, WN2 5JA"
          phone="07729188481"
          submitText="Send Inquiry"
          successText="Thank you. We will contact you shortly."
          images={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MkzgsmUMZB7rX80ptUkKv9jjbS/uploaded-1797259642176-c3qu6o0o.png?_wi=3",
              imageAlt: "Stair runner carpet installation"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150712937.jpg",
              imageAlt: "Modern styled small entryway"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-taking-break-while-sitting-floor_23-2148384548.jpg",
              imageAlt: "Young man taking a break while sitting on the floor"
            }
          ]}
          sendingText="Sending inquiry..."
          errorText="Could not send. Please try again."
          labels={{
            name: "Full Name",
            company: "Address or Area",
            phone: "Phone Number",
            message: "Project Details & Room Sizes"
          }}
        />
      </div>
    </>
  );
}

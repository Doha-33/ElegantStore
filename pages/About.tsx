import React from 'react';

const About: React.FC = () => {
  return (
    <div className="w-full">
      {/* HeroSection */}
      <section 
        className="flex min-h-[50vh] w-full items-center justify-center bg-cover bg-center py-20 lg:py-32" 
        style={{backgroundImage: 'linear-gradient(rgba(43, 45, 66, 0.5) 0%, rgba(43, 45, 66, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDyhslTcwgAMyfrlWwUZO8Rq-6XaJkRiw6SbXqf1NQqnUyCrWYejvHbaY8h_8KzLoU0QkEFN1T57jkmWWxo64hVmS9sl9W_wdlFK9EvMVW0slHOOMaEZtaEH-YRaudkSoi9E9LgIwGhLkA8dvkxvMdZbJO_oXgV3aUNIbCEXWZu2yfzMRxZVAN7xL1xdGNctRXRbmNVYJyXvTL0zcxXHI0BXmmCn5koX21Krvl_FRMvq0UFzA1dMO5Jk7QGParrKZCGJ7kRUA7fxTE")'}}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl font-display">
            Crafting Quality with Passion
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Discover the story behind our brand and the values that drive our commitment to excellence.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-secondary dark:text-white md:text-4xl">Our Story</h2>
            <p className="mt-3 text-secondary/70 dark:text-gray-400">From a Simple Idea to a Thriving Brand</p>
          </div>
          <div className="flex flex-col items-center gap-8 rounded-xl lg:flex-row lg:gap-16">
            <div className="w-full flex-1 lg:order-2">
              <img 
                className="aspect-video w-full rounded-lg object-cover shadow-lg" 
                alt="A modern workshop with design tools and sketches on a table, representing the brand's creative beginnings." 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKCJ5Dl3TRsmv7dAUF50w8OHHt1-YAL3iShtpjxFYmGWCx7PxsABfS9D0VAklJ1OgTTOUU37CanHO4Q7nqvvTsRjX--UXp5-F6ytaL1UvNGqXdMn_a9-Lzge4aNM2WogjteYqD1hYeILOD8Nf6YBmRkvNJlInkHVrVLnbQytiLCiQruldJL-s-8K65LGRnzmbwVtWLzVvVzwp2_6d-TIUaR4ODumr_SiebfZXogdoxLp2eR28k3w690Wa3coN3S22--q1Q37PUdQo"
              />
            </div>
            <div className="flex-1 lg:order-1">
              <div className="flex flex-col gap-4">
                <p className="text-lg leading-relaxed text-secondary/80 dark:text-gray-300">
                  Our journey began with a simple passion for quality and design. We wanted to create products that were not only beautiful but also meaningful. It all started in a small workshop, fueled by late nights and a relentless pursuit of perfection. This section details our company's origin, the inspiration behind our first product, and the milestones that have shaped us into the brand we are proud to be today.
                </p>
                <p className="text-lg leading-relaxed text-secondary/80 dark:text-gray-300">
                  We believe that every item should tell a story, and ours is one of dedication, craftsmanship, and a deep respect for our customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="bg-gray-50 dark:bg-secondary/10 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-secondary dark:text-white md:text-4xl">Our Mission & Values</h2>
            <p className="mt-3 text-secondary/70 dark:text-gray-400">The principles that guide everything we do.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center gap-4 rounded-xl bg-white dark:bg-gray-800 p-8 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                <span className="material-symbols-outlined text-3xl">workspace_premium</span>
              </div>
              <h3 className="text-xl font-bold text-secondary dark:text-white">Uncompromising Quality</h3>
              <p className="text-secondary/80 dark:text-gray-400">We source the finest materials and hold our craftsmanship to the highest standards.</p>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-xl bg-white dark:bg-gray-800 p-8 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                <span className="material-symbols-outlined text-3xl">eco</span>
              </div>
              <h3 className="text-xl font-bold text-secondary dark:text-white">Sustainable Practices</h3>
              <p className="text-secondary/80 dark:text-gray-400">We are committed to minimizing our environmental impact and making responsible choices.</p>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-xl bg-white dark:bg-gray-800 p-8 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                <span className="material-symbols-outlined text-3xl">lightbulb</span>
              </div>
              <h3 className="text-xl font-bold text-secondary dark:text-white">Customer-Centric Design</h3>
              <p className="text-secondary/80 dark:text-gray-400">Our customers are at the heart of our design process, creating products that delight and inspire.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-secondary dark:text-white md:text-4xl">Meet the Team</h2>
            <p className="mt-3 text-secondary/70 dark:text-gray-400">The passionate individuals behind our brand.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              { name: 'Jane Doe', role: 'Founder & CEO', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPcyiMW5roi1gtq1uNsw4X5Nomypi-DnzEbafdAJUGH_hpanLHLSKtiGup9E1gsw6m-Sh8NC9yCdPFHQ19sK-uHaYRSMaR0Esi74wbNY1rvI8GuTP793-87e-mhN_K-qJwz2Cz4fMW4bjB_tf1d5CjX5aG70cwzSmEgbgpa3yKuR-q5OseBzZme8-DzPKYwXIBI35WdCd3NfrONqzbwK4Z0_tZqsMB7viydgksKnjn0Xj4dxQ5Oea4QLnvVbIgTQyGTYprFKRqI1g' },
              { name: 'John Smith', role: 'Head of Design', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVAgPwXfFB17Yfxn1XR14LZ7uoGrSipOdraLKYmP9ra2C7BJr8MwpKv4voKwNAdYuwqkhYc3idXqMC5vZ5VV1nFnkTgPz9SO-KRXhWv7-UW_SD3EBLkBdK55ouswFRoUfp1S5teFDsg3HisyF06IWl4dEby3IcueACmZ57AdNpeHUZWWJ6biS8MKS7xTcvy977u4SE3PKH-B2yAkNy_qpmR1y2KrEvoksZnl0pK-evZcjA_aAy6Jc_IQfIS-jVPNE3RUGnJYsWtrw' },
              { name: 'Michael Lee', role: 'Lead Artisan', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeenuBQPBhPokwOP9mcWqXuWr3e2jR7qRsclrnb0DUvZtEqeJ-ST6uAQPR-If22n5WySvv8gfK4Gn7fXXjoHI-cQDPclkFBT1fG0ji_-Y6_AyxXDC9_-JXhqaFZkkh0Xzz73OubIEU6wU7zzULIGPDHSDcpVPDcAgjwC7_Hjo0DomXB3pisu5QIIZrVkdtGI4xm-5jTdALwFbyQWUd7yi6bp4bhrh-6cTzcS5MDhhscKeizAWNA5WHRJUgwcomGiF1kBbBp-Ay7Ks' },
              { name: 'Emily Carter', role: 'Marketing Director', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDceXGccy5ka_2ZWpreRtNUVw7dl0llt5KhxGN5F4Po-84kFA7UjQHwqj_ZJs878EoTXezbZM1d71gp07TinLGfz7U5VWD8X6Ljj7jcLEYpZV3c2t85ccOGEonei83w6_sGof8PyW7yD3T_HQESnhb9jwdGULc9OkUF5y_ADgO1dIb8bUti8Qqqu1aVL05w0-r6mZahLj9ixvakNr3px4xnINE4PKc4ohxK8JNIDnR_OGKKge4sCsuAlgeArc2ApPpXhbzDcSTNLaU' }
            ].map((member, i) => (
              <div key={i} className="group overflow-hidden rounded-xl bg-white dark:bg-gray-800 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl">
                <img className="aspect-[4/5] w-full object-cover" alt={`Portrait of ${member.name}`} src={member.img} />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-secondary dark:text-white">{member.name}</h3>
                  <p className="text-sm text-primary">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div 
            className="flex min-h-[300px] flex-col items-center justify-center gap-6 rounded-xl bg-cover bg-center p-8 text-center" 
            style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAO8kQBh24oN6MvIgFTXL87_bQ0LTJAq-B7Lsocsi8iuiUy8Rff05UwhvZFxpYceGux2szrrm2VQIMVVoGWNsa68_DpMsNpElN9ThF-t4H6Yq-oG2S-Qw9RdHamiQ0dwes0Mf2Ep5_tg-AX8h_eXWAKf9vtrbjQnAnV0Au8x2YY4gHV6x4X2XOsLAlmzSUeuNsBr0aXFDt9M5JQbyf3Ip8llpsc_vROHVZD3mkqRH9Sl5Adgap8q1W_bbnRWwdOg9-daimVnl3F6_Q")'}}
          >
            <h2 className="text-3xl font-bold text-white md:text-4xl">Ready to Find Your Perfect Piece?</h2>
            <p className="max-w-xl text-white/90">Inspired by our story? Explore our collection and discover the quality and passion woven into every product.</p>
            <button className="flex h-12 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg transition-transform hover:scale-105">
              <span className="truncate">Explore Our Collection</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
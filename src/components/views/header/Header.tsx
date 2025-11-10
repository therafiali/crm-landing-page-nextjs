import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/icons/LOGO.png";

const Header = () => {
  return (
    <div className="sticky top-0 z-(--site-header-z-index)">
      <header className="border-subtle-stroke border-b bg-primary-background/95 dark:bg-primary-background">
        <div className="-z-1 absolute inset-0 backdrop-blur-md" />
        <div
          className="site-banner dark isolate flex h-(--site-header-banner-visible-height) w-full items-center justify-center bg-(--color-banner-background)"
          style={{
            boxShadow:
              "0px 1px 2px 0px oklch(0 0 0 / 0.01),0px 2px 4px -1px oklch(0 0 0 / 0.02),0px 4px 8px -2px oklch(0 0 0 / 0.03)",
          }}
        >
          <div className="container flex h-full items-center justify-center">
            <div className="relative flex size-full items-stretch justify-center px-12 max-md:justify-start max-md:pl-0">
              <a
                className="group relative flex size-full items-center justify-center gap-1.5 text-white max-md:justify-start"
                href="/blog/zara-raises-52m-series-b"
              >
                <span className="zara-group-hover-underline relative truncate text-[13px]/5">
                  Announcing our $52M Series B, led by Google Ventures
                </span>{" "}
                <svg
                  width={14}
                  height={14}
                  viewBox="0 0 14 14"
                  fill="none"
                  className="transition-[translate] duration-400 ease-in-out group-hover:translate-x-0.25 group-hover:duration-150 group-active:translate-x-0.25 group-active:duration-50"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.1"
                    d="M2.25 7h9.5m0 0L8.357 3.5M11.75 7l-3.393 3.5"
                  />
                </svg>
              </a>
              <button className="inline-flex cursor-pointer items-center justify-center text-nowrap border text-base transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-outline size-8 rounded-[10px] -translate-y-1/2 !bg-transparent !border-transparent dark absolute top-1/2 right-0 hover:!border-tertiary-foreground">
                <svg
                  className="dark:text-white-500 text-tertiary-foreground"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 18 18"
                  width={18}
                  height={18}
                  fill="none"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.1"
                    d="m12.5 5.5-7 7m7 0-7-7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="container mx-auto">
          <nav className="pt-2 pb-[7px] lg:pt-4 lg:pb-[15px]">
            <div className="flex items-center justify-between">
              <div className="flex grow items-center gap-x-9">
                <Link href={"/"}>
                  <Image
                    src={Logo}
                    alt="Hero light image"
                    className="cursor-pointer rounded-3xl block "
                    width={100}
                  />
                </Link>
                <nav
                  aria-label="Main"
                  data-orientation="horizontal"
                  dir="ltr"
                  className="relative z-1"
                >
                  <div style={{ position: "relative" }}>
                    <ul
                      data-orientation="horizontal"
                      className="hidden items-center gap-x-1.5 lg:flex"
                      dir="ltr"
                    >
                      <li>
                        <button
                          className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-ghost h-9 gap-x-1.5 rounded-[10px] px-3 has-[>svg:last-child,>img:last-child]:pr-2 has-[>svg:first-child,>img:first-child]:pl-2 group select-none text-[15px]"
                          aria-activedescendant="true"
                          id="radix-_R_iqpf9cfb_-trigger-radix-_R_4biqpf9cfb_"
                          data-state="closed"
                          aria-expanded="false"
                          aria-controls="radix-_R_iqpf9cfb_-content-radix-_R_4biqpf9cfb_"
                          data-radix-collection-item=""
                        >
                          <span>Platform</span>
                          <svg
                            className="transition-[transform,translate] duration-400 ease-in-out group-data-open:translate-y-0.25 group-data-open:duration-150"
                            xmlns="http://www.w3.org/2000/svg"
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.2"
                              d="M5.25 7.125 9 10.875l3.75-3.75"
                            />
                          </svg>
                        </button>
                      </li>
                      <li>
                        <button
                          className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-ghost h-9 gap-x-1.5 rounded-[10px] px-3 has-[>svg:last-child,>img:last-child]:pr-2 has-[>svg:first-child,>img:first-child]:pl-2 group select-none text-[15px]"
                          aria-activedescendant="true"
                          id="radix-_R_iqpf9cfb_-trigger-radix-_R_4jiqpf9cfb_"
                          data-state="closed"
                          aria-expanded="false"
                          aria-controls="radix-_R_iqpf9cfb_-content-radix-_R_4jiqpf9cfb_"
                          data-radix-collection-item=""
                        >
                          <span>Resources</span>
                          <svg
                            className="transition-[transform,translate] duration-400 ease-in-out group-data-open:translate-y-0.25 group-data-open:duration-150"
                            xmlns="http://www.w3.org/2000/svg"
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.2"
                              d="M5.25 7.125 9 10.875l3.75-3.75"
                            />
                          </svg>
                        </button>
                      </li>
                      <li>
                        <a
                          className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-ghost h-9 gap-x-1.5 rounded-[10px] px-3 has-[>svg:last-child,>img:last-child]:pr-2 has-[>svg:first-child,>img:first-child]:pl-2 max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base max-lg:has-[>svg:last-child,>img:last-child]:pr-3 max-lg:has-[>svg:first-child,>img:first-child]:pl-3 text-[15px]"
                          data-radix-collection-item=""
                          href="/customers"
                        >
                          Customers
                        </a>
                      </li>
                      <li>
                        <a
                          className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-ghost h-9 gap-x-1.5 rounded-[10px] px-3 has-[>svg:last-child,>img:last-child]:pr-2 has-[>svg:first-child,>img:first-child]:pl-2 max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base max-lg:has-[>svg:last-child,>img:last-child]:pr-3 max-lg:has-[>svg:first-child,>img:first-child]:pl-3 text-[15px]"
                          data-radix-collection-item=""
                          href="/pricing"
                        >
                          Pricing
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="absolute top-full left-0 hidden w-full sm:block" />
                </nav>
              </div>
              <button className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border text-base transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-ghost size-9 rounded-[10px] lg:hidden">
                <svg
                  className="text-black-500 dark:text-white-500 h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.2"
                    d="M15 6H3M15 12H3"
                  />
                </svg>
              </button>
              <div className="hidden gap-x-2.5 lg:flex">
                <a
                  href="https://app.zara.com/"
                  className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-outline h-9 gap-x-1.5 rounded-[10px] px-3 text-sm has-[>svg:last-child,>img:last-child]:pr-2 has-[>svg:first-child,>img:first-child]:pl-2 max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base max-lg:has-[>svg:last-child,>img:last-child]:pr-3 max-lg:has-[>svg:first-child,>img:first-child]:pl-3"
                >
                  Sign in
                </a>
                <a
                  href="https://app.zara.com/welcome/sign-in"
                  className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 disabled:pointer-events-none disabled:cursor-default button-primary h-9 gap-x-1.5 rounded-[10px] px-3 text-sm has-[>svg:last-child,>img:last-child]:pr-2 has-[>svg:first-child,>img:first-child]:pl-2 max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base max-lg:has-[>svg:last-child,>img:last-child]:pr-3 max-lg:has-[>svg:first-child,>img:first-child]:pl-3"
                >
                  Start for free
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default Header;

import React from "react";

const Footer = () => {
  return (
    <footer className="relative flex px-10 mx-auto min-h-[40svh] w-full flex-col justify-between bg-black dark:bg-black-0 dark">
      {/* <svg width="100%" height={1} className="text-subtle-stroke">
        <line
          x1={0}
          y1="0.5"
          x2="100%"
          y2="0.5"
          stroke="currentColor"
          strokeLinecap="round"
        />
      </svg> */}
      <div className="container flex-1">
        <div className="grid grid-cols-12 gap-y-12 px-px pt-20 pb-12">
          <div className="col-[1/2] max-lg:col-[1/3] max-md:col-[1/4] max-xs:col-[1/5]">
            <a
              className="-m-1.5 inline-block w-[calc(100%+12px)] rounded-lg p-1.5"
              href="/"
            >
              <svg
                width={103}
                height={26}
                viewBox="0 0 103 26"
                fill="none"
                className="w-full text-primary-background dark:text-white-200"
              >
                <path
                  d="M84.2267 1.03809H79.9922V5.27257H84.2267V1.03809Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M67.7423 11.9094H64.0236V18.7905C64.0236 19.364 64.1661 19.7836 64.4529 20.0473C64.7396 20.3129 65.1592 20.4669 65.7097 20.5112C66.2602 20.5324 66.9454 20.5227 67.7615 20.4785V24.3492C64.8725 24.6802 62.811 24.4146 61.5753 23.5562C60.3627 22.6746 59.7564 21.0867 59.7564 18.7924V11.9113H56.8789V7.80774H59.7564V4.46635L64.0236 3.17676V7.80967H70.6198V4.46828L74.887 3.17868V7.81159H78.6249V11.9152H74.887V18.7962C74.887 19.3698 75.0294 19.7894 75.3162 20.0531C75.603 20.3187 76.0226 20.4727 76.5731 20.517C77.1236 20.5381 77.8088 20.5285 78.623 20.4842V24.3549C75.7339 24.686 73.6725 24.4204 72.4368 23.5619C71.2242 22.6804 70.6179 21.0925 70.6179 18.7981V11.9171H67.7404L67.7423 11.9094Z"
                  fill="currentColor"
                />
                <path
                  d="M84.2477 7.80371H79.9805V24.3471H84.2477V7.80371Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M94.3015 7.375C89.4973 7.375 85.6016 11.2707 85.6016 16.0769C85.6016 20.883 89.4973 24.7787 94.3015 24.7787C99.1057 24.7787 103.001 20.883 103.001 16.0769C103.001 11.2707 99.1076 7.375 94.3015 7.375V7.375ZM94.2861 20.6771C91.7377 20.6771 89.6705 18.6099 89.6705 16.0615C89.6705 13.5131 91.7377 11.4459 94.2861 11.4459C96.8345 11.4459 98.8998 13.5111 98.8998 16.0615C98.8998 18.6118 96.8345 20.6771 94.2861 20.6771V20.6771Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M51.2865 7.7715V8.68961C49.9526 7.85812 48.3782 7.375 46.6902 7.375C41.886 7.375 37.9902 11.2707 37.9902 16.0769C37.9902 20.883 41.886 24.7787 46.6902 24.7787C48.3782 24.7787 49.9526 24.2975 51.2865 23.4641V24.3822H55.521V7.7715H51.2865ZM46.6748 20.6771C44.1264 20.6771 42.0592 18.6099 42.0592 16.0615C42.0592 13.5131 44.1264 11.4459 46.6748 11.4459C49.2232 11.4459 51.2461 13.4707 51.2865 15.9845V16.1365C51.2461 18.6503 49.1981 20.6751 46.6748 20.6751V20.6771Z"
                  fill="currentColor"
                />
                <path
                  d="M30.6468 17.7823L28.0599 13.6422C28.0599 13.6422 28.0503 13.6248 28.0445 13.6172L27.8405 13.2919C27.4555 12.674 26.7895 12.3045 26.062 12.3025L21.8949 12.2891L21.6042 12.7549L16.6249 20.7234L16.3496 21.1642L18.4361 24.4978C18.821 25.1176 19.487 25.4872 20.2203 25.4872H26.06C26.7799 25.4872 27.4613 25.108 27.8424 24.4998L28.0483 24.1706C28.0483 24.1706 28.056 24.161 28.058 24.1572L30.6487 20.0112C31.0741 19.3337 31.0741 18.4579 30.6487 17.7823H30.6468ZM29.8576 19.5166L27.2669 23.6625C27.2553 23.6817 27.2419 23.6971 27.2303 23.7125C27.1398 23.8146 27.0224 23.828 26.9705 23.828C26.9108 23.828 26.7645 23.8107 26.6702 23.6606L24.0795 19.5146C24.0506 19.4684 24.0256 19.4203 24.0025 19.3683C23.9794 19.3183 23.9621 19.2683 23.9467 19.2163C23.8889 19.0084 23.8889 18.7851 23.9467 18.5773C23.9755 18.4753 24.0198 18.3732 24.0775 18.2809L26.6644 14.1388C26.6644 14.1388 26.6683 14.133 26.6702 14.1291C26.7318 14.0367 26.8088 13.9944 26.8762 13.9809C26.9031 13.9732 26.9262 13.9713 26.9454 13.9675C26.9551 13.9675 26.9647 13.9675 26.9743 13.9675C27.034 13.9675 27.1822 13.9867 27.2746 14.1368L29.8615 18.277C30.0982 18.6543 30.0982 19.1393 29.8615 19.5166H29.8576Z"
                  fill="currentColor"
                />
                <path
                  d="M22.9913 7.7644C23.4148 7.08496 23.4148 6.21112 22.9913 5.53553L20.4044 1.39536L20.1889 1.04697C19.802 0.429125 19.136 0.0595703 18.4046 0.0595703H12.5649C11.8354 0.0595703 11.1694 0.429125 10.7806 1.0489L0.323361 17.7847C0.113561 18.1196 0 18.5065 0 18.8992C0 19.2918 0.111636 19.6787 0.321436 20.0117L3.12582 24.5022C3.5127 25.1219 4.17866 25.4896 4.90815 25.4896H10.7479C11.4812 25.4896 12.1472 25.12 12.5321 24.5002L12.7458 24.1615C12.7458 24.1615 12.7458 24.1615 12.7458 24.1576C12.7458 24.1576 12.7496 24.1519 12.7496 24.1499L14.8342 20.8162L21.0127 10.9287L22.9875 7.76633L22.9913 7.7644ZM22.3812 6.64996C22.3812 6.86361 22.3215 7.07919 22.2002 7.26974L11.9566 23.6649C11.8643 23.8131 11.716 23.8304 11.6564 23.8304C11.5967 23.8304 11.4504 23.8131 11.3561 23.6649L8.7673 19.517C8.53248 19.1417 8.53248 18.6586 8.7673 18.2794L19.0109 1.8881C19.1033 1.73797 19.2515 1.72064 19.3112 1.72064C19.3708 1.72064 19.519 1.73797 19.6134 1.89002L22.2002 6.03019C22.3215 6.22074 22.3812 6.43632 22.3812 6.64996V6.64996Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
          <div className="col-[5/-1] columns-4 gap-0 max-xl:col-[4/-1] max-xl:columns-3 max-lg:col-[1/-1] max-lg:columns-2 max-xs:columns-1">
            <div className="break-inside-avoid pb-7">
              <span className="text-[#3E5967] text-sm">
                <h2 className="py-1 text-[#464c52] text-sm">
                  Platform
                </h2>
              </span>
              <ul className="flex flex-col">
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/refer"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Refer a team
                    </span>
                    <div className="ml-1.5 rounded-[10px] bg-Blue-500 px-1.5 py-1 font-normal text-[10px] text-white leading-[7px] tracking-normal">
                      New
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-white transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/changelog"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Changelog
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://chrome.google.com/webstore/detail/attio/legacbojjmajoedfolbjlekjjkepadph/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Gmail extension
                    </span>
                    <svg
                      width={14}
                      height={14}
                      viewBox="0 0 14 14"
                      fill="none"
                      className="-rotate-45 ml-0.5 text-[#3E5967] transition-colors duration-200 ease-in-out-cubic group-hover:text-secondary-foreground group-hover:delay-50 group-focus:text-secondary-foreground group-focus:delay-50 group-active:text-primary-foreground group-active:duration-50"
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
                </li>
                <li>
                  <a
                    href="https://apps.apple.com/gb/app/attio/id1511545395"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      iOS app
                    </span>
                    <svg
                      width={14}
                      height={14}
                      viewBox="0 0 14 14"
                      fill="none"
                      className="-rotate-45 ml-0.5 text-[#3E5967] transition-colors duration-200 ease-in-out-cubic group-hover:text-secondary-foreground group-hover:delay-50 group-focus:text-secondary-foreground group-focus:delay-50 group-active:text-primary-foreground group-active:duration-50"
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
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.attio&gl=GB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Android app
                    </span>
                    <svg
                      width={14}
                      height={14}
                      viewBox="0 0 14 14"
                      fill="none"
                      className="-rotate-45 ml-0.5 text-[#3E5967] transition-colors duration-200 ease-in-out-cubic group-hover:text-secondary-foreground group-hover:delay-50 group-focus:text-secondary-foreground group-focus:delay-50 group-active:text-primary-foreground group-active:duration-50"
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
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/security"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Security
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="break-inside-avoid pb-7">
              <span className="text-[#3E5967] text-sm">
                <h2 className="py-1 text-[#3E5967] text-sm">
                  Company
                </h2>
              </span>
              <ul className="flex flex-col">
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/customers"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Customers
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/blog"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Announcements
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/engineering/blog"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Engineering blog
                    </span>
                    <div className="ml-1.5 rounded-[10px] bg-Blue-500 px-1.5 py-1 font-normal text-[10px] text-white leading-[7px] tracking-normal">
                      New
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/careers"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Careers
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/redefine"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Manifesto
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/partners"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Become a partner
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="break-inside-avoid pb-7">
              <span className="text-[#3E5967] text-sm">
                <h2 className="py-1 text-[#3E5967] text-sm">
                  Import from
                </h2>
              </span>
              <ul className="flex flex-col">
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help/reference/imports-and-exports/migrate-data-from-another-crm?source=footer_salesforce"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Salesforce
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help/reference/imports-and-exports/migrate-data-from-another-crm?source=footer_hubspot"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Hubspot
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help/reference/imports-and-exports/migrate-data-from-another-crm?source=footer_pipedrive"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Pipedrive
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help/reference/imports-and-exports/migrate-data-from-another-crm?source=footer_zoho"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Zoho
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help/reference/imports-and-exports/import-data-into-attio?source=footer_excel"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Excel
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help/reference/imports-and-exports/import-data-into-attio?source=footer_csv"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      CSV
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="break-inside-avoid pb-7">
              <span className="text-[#3E5967] text-sm">
                <h2 className="py-1 text-[#3E5967] text-sm">
                  Attio for
                </h2>
              </span>
              <ul className="flex flex-col">
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/solution/startup-crm"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Startups
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/solution/deal-flow-management-software"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Deal flow
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="break-inside-avoid pb-7">
              <span className="text-[#3E5967] text-sm">
                <h2 className="py-1 text-[#3E5967] text-sm">Apps</h2>
              </span>
              <ul className="flex flex-col">
                <li>
                  <a
                    href="https://attio.com/apps/gmail"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Gmail
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/outlook"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Outlook
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/segment"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Segment
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/mailchimp"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Mailchimp
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/slack"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Slack
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/outreach"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Outreach
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/mixmax"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Mixmax
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/typeform"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Typeform
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://attio.com/apps/zapier"
                    target="_self"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Zapier
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="break-inside-avoid pb-7">
              <span className="text-[#3E5967] text-sm">
                <h2 className="py-1 text-[#3E5967] text-sm">
                  Resources
                </h2>
              </span>
              <ul className="flex flex-col">
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/startups"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Startup program
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/help"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Help center
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/templates"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Automation templates
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.attio.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Developers
                    </span>
                    <svg
                      width={14}
                      height={14}
                      viewBox="0 0 14 14"
                      fill="none"
                      className="-rotate-45 ml-0.5 text-[#3E5967] transition-colors duration-200 ease-in-out-cubic group-hover:text-secondary-foreground group-hover:delay-50 group-focus:text-secondary-foreground group-focus:delay-50 group-active:text-primary-foreground group-active:duration-50"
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
                </li>
                <li>
                  <a
                    href="https://status.attio.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      System status
                    </span>
                    <svg
                      width={14}
                      height={14}
                      viewBox="0 0 14 14"
                      fill="none"
                      className="-rotate-45 ml-0.5 text-[#3E5967] transition-colors duration-200 ease-in-out-cubic group-hover:text-secondary-foreground group-hover:delay-50 group-focus:text-secondary-foreground group-focus:delay-50 group-active:text-primary-foreground group-active:duration-50"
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
                </li>
                <li>
                  <a
                    href="/experts"
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Hire an expert
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group -mx-1 flex w-fit items-center rounded-lg p-1 font-normal text-sm text-tertiary-foreground transition-[color] duration-150 ease-out hover:text-secondary-foreground focus-visible:text-secondary-foreground active:text-primary-foreground active:duration-50"
                    href="/download"
                  >
                    <span className="attio-group-hover-underline group-hover:duration-150">
                      Downloads
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-secondary-background dark:bg-black-50">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-6 px-px py-10">
            <div className="-ml-1 flex items-center gap-1">
              <a
                href="https://linkedin.com/company/attio"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex size-7 shrink-0 items-center justify-center rounded-lg text-[#3E5967] transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 448 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                </svg>
              </a>
              <a
                href="https://twitter.com/attio"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex size-7 shrink-0 items-center justify-center rounded-lg text-[#3E5967] transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                </svg>
              </a>
              <a
                href="https://dribbble.com/attio"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex size-7 shrink-0 items-center justify-center rounded-lg text-[#3E5967] transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M256 8C119.252 8 8 119.252 8 256s111.252 248 248 248 248-111.252 248-248S392.748 8 256 8zm163.97 114.366c29.503 36.046 47.369 81.957 47.835 131.955-6.984-1.477-77.018-15.682-147.502-6.818-5.752-14.041-11.181-26.393-18.617-41.614 78.321-31.977 113.818-77.482 118.284-83.523zM396.421 97.87c-3.81 5.427-35.697 48.286-111.021 76.519-34.712-63.776-73.185-116.168-79.04-124.008 67.176-16.193 137.966 1.27 190.061 47.489zm-230.48-33.25c5.585 7.659 43.438 60.116 78.537 122.509-99.087 26.313-186.36 25.934-195.834 25.809C62.38 147.205 106.678 92.573 165.941 64.62zM44.17 256.323c0-2.166.043-4.322.108-6.473 9.268.19 111.92 1.513 217.706-30.146 6.064 11.868 11.857 23.915 17.174 35.949-76.599 21.575-146.194 83.527-180.531 142.306C64.794 360.405 44.17 310.73 44.17 256.323zm81.807 167.113c22.127-45.233 82.178-103.622 167.579-132.756 29.74 77.283 42.039 142.053 45.189 160.638-68.112 29.013-150.015 21.053-212.768-27.882zm248.38 8.489c-2.171-12.886-13.446-74.897-41.152-151.033 66.38-10.626 124.7 6.768 131.947 9.055-9.442 58.941-43.273 109.844-90.795 141.978z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@attioCRM"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex size-7 shrink-0 items-center justify-center rounded-lg text-[#3E5967] transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 576 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                </svg>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-normal text-[#3E5967] text-xs">
              <p>
                © {/* */}2025{/* */} Attio Ltd. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-x-6">
                <a
                  className="-mx-1 rounded-lg p-1 transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
                  href="/legal/terms-and-conditions"
                >
                  Terms &amp; Conditions
                </a>
                <a
                  className="-mx-1 rounded-lg p-1 transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
                  href="/legal/privacy"
                >
                  Privacy Policy
                </a>
                <a
                  href="https://attio.com/llms.txt"
                  className="-mx-1 rounded-lg p-1 transition-colors duration-400 ease-in-out hover:text-tertiary-foreground hover:duration-150 active:text-secondary-foreground active:duration-50"
                >
                  LLMs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

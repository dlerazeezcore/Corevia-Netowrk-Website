import React from "react";
import * as u from "react/jsx-runtime";
import { asset, container, headingFont } from "../../layout";
import { Icon } from "../../../design/icons";
import { CaseHead } from "../../case/CaseHead";
import { CardHead, CheckList } from "../../case/parts";

const laveenShot = (v) => asset(`work/laveen/${v}.webp`);
const LAVEEN_SCREENS = [
  {
    id: "search",
    label: "Search",
    d: "wings-search",
    m: "wings-m-search",
    cap: "One search, live airline fares, and the agency's balance always in view. Schedule changes arrive as notices that list the tickets they affect.",
  },
  {
    id: "fares",
    label: "Live fares",
    d: "wings-fares",
    m: "wings-m-fares",
    cap: "Fare families side by side with baggage and rules, held at that price while the agent decides.",
  },
  {
    id: "bags",
    label: "Bags & price",
    d: "wings-bags",
    m: "wings-m-fares",
    cap: "Bags and services are added before a name is typed. The total moves as the agent builds the trip.",
  },
  {
    id: "bookings",
    label: "Bookings",
    d: "wings-bookings",
    m: "wings-m-bookings",
    cap: "Every ticket with its real status — issued, change requested, flight notice — and its PDF one click away.",
  },
  {
    id: "wallet",
    label: "Wallet",
    d: "wings-wallet",
    m: "wings-m-wallet",
    cap: "Prepaid cash and an agreed credit line on a permanent ledger, with an email before the balance runs low.",
  },
  {
    id: "desk",
    label: "Staff desk",
    d: "wings-admin-home",
    m: "wings-m-staff",
    cap: "The operations view: what is waiting, what failed, and what needs a decision. Money stays held until someone resolves it.",
  },
  {
    id: "admin",
    label: "Admin panel",
    d: "wings-admin-panel",
    m: "wings-m-staff",
    cap: "Setup without a developer: companies, prices, exchange rates, announcements, connections and feature switches.",
  },
];
function ScreenViewer() {
  const [v, z] = React.useState(1),
    M = React.useRef(null),
    r = LAVEEN_SCREENS[v];
  React.useEffect(() => {
    const _ = M.current;
    if (!_ || !("IntersectionObserver" in window)) return;
    const O = new IntersectionObserver(
      (w) => {
        w.some((b) => b.isIntersecting) &&
          (O.disconnect(),
          LAVEEN_SCREENS.forEach((b) => {
            ((new Image().src = laveenShot(b.d)),
              (new Image().src = laveenShot(b.m)));
          }));
      },
      {
        rootMargin: "200px",
      },
    );
    return (O.observe(_), () => O.disconnect());
  }, []);
  const N = (_) => {
    (_.key !== "ArrowRight" && _.key !== "ArrowLeft") ||
      (_.preventDefault(),
      z(
        (O) =>
          (O + (_.key === "ArrowRight" ? 1 : LAVEEN_SCREENS.length - 1)) %
          LAVEEN_SCREENS.length,
      ));
  };
  return u.jsxs("div", {
    ref: M,
    className: "lv-viewer",
    children: [
      u.jsx("div", {
        className: "lv-tabs",
        role: "tablist",
        "aria-label": "Product screens",
        onKeyDown: N,
        children: LAVEEN_SCREENS.map((_, O) =>
          u.jsx(
            "button",
            {
              role: "tab",
              "aria-selected": O === v,
              tabIndex: O === v ? 0 : -1,
              className: `lv-tab${O === v ? " is-on" : ""}`,
              onClick: () => z(O),
              children: _.label,
            },
            _.id,
          ),
        ),
      }),
      u.jsxs("div", {
        className: "lv-stage",
        children: [
          u.jsxs("div", {
            className: "lv-desk",
            children: [
              u.jsxs("div", {
                className: "lv-desk-bar",
                children: [
                  u.jsxs("span", {
                    className: "lv-dots",
                    children: [u.jsx("i", {}), u.jsx("i", {}), u.jsx("i", {})],
                  }),
                  u.jsxs("span", {
                    className: "lv-url",
                    children: ["Wings · ", r.label],
                  }),
                  u.jsx("span", {
                    style: {
                      width: 40,
                    },
                  }),
                ],
              }),
              u.jsx(
                "img",
                {
                  className: "lv-shot",
                  src: laveenShot(r.d),
                  width: "2160",
                  height: "1350",
                  alt: `Wings by Laveen — ${r.label}, desktop`,
                },
                r.d,
              ),
            ],
          }),
          u.jsxs("div", {
            className: "lv-phone",
            children: [
              u.jsx("span", {
                className: "lv-phone-notch",
              }),
              u.jsx(
                "img",
                {
                  className: "lv-shot",
                  src: laveenShot(r.m),
                  width: "780",
                  height: "1688",
                  alt: `Wings by Laveen — ${r.label}, mobile`,
                },
                r.m,
              ),
            ],
          }),
        ],
      }),
      u.jsxs("p", {
        className: "lv-cap",
        children: [
          u.jsxs("b", {
            children: [r.label, "."],
          }),
          " ",
          r.cap,
        ],
      }),
    ],
  });
}
function ArchNode({ icon: v, title: z, sub: M }) {
  return u.jsxs("div", {
    className: "lv-node",
    children: [
      u.jsx("span", {
        className: "lv-node-ic",
        children: u.jsx(v, {
          size: 18,
        }),
      }),
      u.jsxs("span", {
        children: [
          u.jsx("b", {
            children: z,
          }),
          u.jsx("em", {
            children: M,
          }),
        ],
      }),
    ],
  });
}
function LaveenArchitecture() {
  const v = [
    "Live fares",
    "Pricing rules",
    "Wallets & credit",
    "Ticketing",
    "Flight changes",
    "Bags & services",
  ];
  return u.jsxs("div", {
    className: "lv-arch",
    children: [
      u.jsxs("div", {
        className: "lv-arch-head",
        children: [
          u.jsx("span", {
            className: "lv-kicker",
            children: "One connected stack",
          }),
          u.jsx("p", {
            children:
              "Three ways in, one system in the middle, and the back office updating itself behind it.",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "lv-arch-row lv-cols-3",
        children: [
          u.jsx(ArchNode, {
            icon: Icon.Monitor,
            title: "Web portal",
            sub: "Agencies and staff",
          }),
          u.jsx(ArchNode, {
            icon: Icon.Smartphone,
            title: "Mobile",
            sub: "The same desk on a phone",
          }),
          u.jsx(ArchNode, {
            icon: Icon.Sparkles,
            title: "AI assistants",
            sub: "Claude · ChatGPT · via MCP",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "lv-links lv-cols-3",
        "aria-hidden": "true",
        children: [u.jsx("i", {}), u.jsx("i", {}), u.jsx("i", {})],
      }),
      u.jsxs("div", {
        className: "lv-core",
        children: [
          u.jsxs("span", {
            className: "lv-core-title",
            children: [
              u.jsx(Icon.Ticket, {
                size: 18,
              }),
              "Reservation system",
            ],
          }),
          u.jsx("span", {
            className: "lv-core-chips",
            children: v.map((z) =>
              u.jsx(
                "span",
                {
                  children: z,
                },
                z,
              ),
            ),
          }),
        ],
      }),
      u.jsxs("div", {
        className: "lv-links lv-cols-4",
        "aria-hidden": "true",
        children: [
          u.jsx("i", {}),
          u.jsx("i", {}),
          u.jsx("i", {}),
          u.jsx("i", {}),
        ],
      }),
      u.jsxs("div", {
        className: "lv-arch-row lv-cols-4",
        children: [
          u.jsx(ArchNode, {
            icon: Icon.BookOpen,
            title: "Accounting",
            sub: "Posted automatically",
          }),
          u.jsx(ArchNode, {
            icon: Icon.Users,
            title: "HR",
            sub: "People and roles",
          }),
          u.jsx(ArchNode, {
            icon: Icon.Mail,
            title: "Email & alerts",
            sub: "Tickets, low balance",
          }),
          u.jsx(ArchNode, {
            icon: Icon.BarChart,
            title: "Reports",
            sub: "Sales, wallet, P&L",
          }),
        ],
      }),
    ],
  });
}
function AssistantChat() {
  return u.jsxs("div", {
    className: "lv-chat",
    "aria-hidden": "true",
    children: [
      u.jsxs("div", {
        className: "lv-chat-head",
        children: [
          u.jsxs("span", {
            className: "lv-chat-title",
            children: [
              u.jsx("span", {
                className: "cv-livedot",
              }),
              "Assistant · connected via MCP",
            ],
          }),
          u.jsxs("span", {
            className: "lv-clients",
            children: [
              u.jsx("b", {
                children: "Claude",
              }),
              u.jsx("b", {
                children: "ChatGPT",
              }),
              u.jsx("b", {
                children: "+ more",
              }),
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        className: "lv-chat-body",
        children: [
          u.jsx("div", {
            className: "lv-msg is-user",
            style: {
              "--d": "0.1s",
            },
            children: "Erbil to Düsseldorf on 10 Dec, one adult.",
          }),
          u.jsxs("div", {
            className: "lv-msg is-tool",
            style: {
              "--d": "0.5s",
            },
            children: [
              u.jsx(Icon.Search, {
                size: 13,
              }),
              "Searching live fares",
            ],
          }),
          u.jsxs("div", {
            className: "lv-msg is-ai",
            style: {
              "--d": "0.9s",
            },
            children: [
              "The 14:05 non-stop has three fares: Basic ",
              u.jsx("b", {
                children: "$189",
              }),
              ", Smart ",
              u.jsx("b", {
                children: "$255",
              }),
              ", BIZclass ",
              u.jsx("b", {
                children: "$339",
              }),
              ". Smart includes a 23 kg bag.",
            ],
          }),
          u.jsx("div", {
            className: "lv-msg is-user",
            style: {
              "--d": "1.3s",
            },
            children: "Prepare Smart.",
          }),
          u.jsxs("div", {
            className: "lv-msg is-tool",
            style: {
              "--d": "1.7s",
            },
            children: [
              u.jsx(Icon.ShieldCheck, {
                size: 13,
              }),
              "Booking prepared · waiting for a yes",
            ],
          }),
          u.jsxs("div", {
            className: "lv-msg is-ai",
            style: {
              "--d": "2.1s",
            },
            children: [
              "Ready to issue for ",
              u.jsx("b", {
                children: "$255.00",
              }),
              ". Wallet after: ",
              u.jsx("b", {
                children: "$995.00",
              }),
              ".",
              u.jsxs("span", {
                className: "lv-confirm",
                children: [
                  u.jsxs("span", {
                    children: [
                      u.jsx(Icon.Check, {
                        size: 13,
                      }),
                      "Confirm & issue",
                    ],
                  }),
                  u.jsx("em", {
                    children: "Nothing is charged until you confirm.",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function BooksFlow() {
  return u.jsxs("div", {
    className: "lv-flow",
    "aria-hidden": "true",
    children: [
      u.jsxs("div", {
        className: "lv-flow-step",
        children: [
          u.jsx("span", {
            className: "lv-flow-ic",
            children: u.jsx(Icon.Ticket, {
              size: 17,
            }),
          }),
          u.jsx("b", {
            children: "Ticket issued",
          }),
          u.jsx("em", {
            children: "Paid from the agency wallet",
          }),
        ],
      }),
      u.jsx("span", {
        className: "lv-flow-arrow",
        children: u.jsx("i", {}),
      }),
      u.jsxs("div", {
        className: "lv-flow-step lv-flow-split",
        children: [
          u.jsxs("span", {
            children: [
              u.jsx("span", {
                className: "lv-flow-ic",
                children: u.jsx(Icon.Receipt, {
                  size: 17,
                }),
              }),
              u.jsx("b", {
                children: "Supplier bill",
              }),
              u.jsx("em", {
                children: "A line on the day's bill",
              }),
            ],
          }),
          u.jsxs("span", {
            children: [
              u.jsx("span", {
                className: "lv-flow-ic",
                children: u.jsx(Icon.FileText, {
                  size: 17,
                }),
              }),
              u.jsx("b", {
                children: "Customer invoice",
              }),
              u.jsx("em", {
                children: "One per booking",
              }),
            ],
          }),
        ],
      }),
      u.jsx("span", {
        className: "lv-flow-arrow",
        children: u.jsx("i", {}),
      }),
      u.jsxs("div", {
        className: "lv-flow-step is-done",
        children: [
          u.jsx("span", {
            className: "lv-flow-ic",
            children: u.jsx(Icon.Check, {
              size: 17,
              strokeWidth: 2.6,
            }),
          }),
          u.jsx("b", {
            children: "In the books",
          }),
          u.jsx("em", {
            children: "No one typed it",
          }),
        ],
      }),
    ],
  });
}
function LaveenPanel() {
  return u.jsxs("div", {
    "data-reveal": !0,
    className: "cv-reveal lv-panel",
    style: {
      transitionDelay: "100ms",
    },
    children: [
      u.jsx("div", {
        className: "lv-panel-grid",
      }),
      u.jsx("div", {
        className: "lv-panel-glow",
      }),
      u.jsxs("div", {
        style: {
          position: "relative",
          zIndex: 1,
        },
        children: [
          u.jsxs("div", {
            className: "lv-head",
            children: [
              u.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                },
                children: [
                  u.jsx("img", {
                    src: asset("assets/laveen-logo-white.svg"),
                    alt: "Laveen",
                    style: {
                      width: 118,
                      height: "auto",
                    },
                  }),
                  u.jsx("span", {
                    className: "lv-headrule",
                  }),
                  u.jsxs("div", {
                    className: "lv-headtag",
                    children: [
                      "Reservations",
                      u.jsx("br", {}),
                      "AI · Operations",
                    ],
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "lv-chip",
                children: [
                  u.jsx("span", {
                    className: "lv-whitedot",
                  }),
                  "The real product, shown with sample data",
                ],
              }),
            ],
          }),
          u.jsx(ScreenViewer, {}),
          u.jsx(LaveenArchitecture, {}),
        ],
      }),
    ],
  });
}

function LaveenCards() {
  return u.jsxs("div", {
    className: "lv-bento",
    children: [
      u.jsxs("article", {
        "data-reveal": !0,
        className: "cv-reveal lv-card lv-span-7",
        children: [
          u.jsx(CardHead, {
            n: "01",
            icon: Icon.Ticket,
            title: "Reservation system",
          }),
          u.jsx("p", {
            className: "lv-lead",
            children:
              "Set up end to end, with the advanced features switched on and tuned for how Laveen sells.",
          }),
          u.jsx("div", {
            className: "lv-feats",
            children: [
              [
                "Live fares",
                "Fare families compared side by side, with rules and baggage.",
              ],
              [
                "Wallets & credit",
                "A permanent ledger per agency, with low-balance alerts.",
              ],
              [
                "Instant ticketing",
                "Price held, paid from the wallet, ticket and PDF in a minute.",
              ],
              [
                "Changes & add-ons",
                "Change a flight or add bags and services after issue.",
              ],
              [
                "Pricing engine",
                "Rules by route, fare and class, plus exchange rates and rounding.",
              ],
              [
                "Staff desk",
                "A needs-attention queue, company controls and feature switches.",
              ],
              [
                "Flight notices",
                "A schedule change lists the tickets it affects, per agency.",
              ],
              [
                "Reports",
                "Sales, wallet statements and user activity, ready to export.",
              ],
            ].map(([M, r]) =>
              u.jsxs(
                "div",
                {
                  children: [
                    u.jsx("b", {
                      children: M,
                    }),
                    u.jsx("span", {
                      children: r,
                    }),
                  ],
                },
                M,
              ),
            ),
          }),
          u.jsx("div", {
            className: "lv-facts",
            children: [
              ["15 min", "Fares held while the agent decides"],
              ["1 minute", "From chosen fare to issued ticket"],
              ["2 balances", "Prepaid cash and an agreed credit line"],
            ].map(([M, r]) =>
              u.jsxs(
                "div",
                {
                  children: [
                    u.jsx("b", {
                      children: M,
                    }),
                    u.jsx("span", {
                      children: r,
                    }),
                  ],
                },
                M,
              ),
            ),
          }),
        ],
      }),
      u.jsxs("article", {
        "data-reveal": !0,
        className: "cv-reveal lv-card lv-span-5 lv-card-ai",
        style: {
          transitionDelay: "80ms",
        },
        children: [
          u.jsx(CardHead, {
            n: "02",
            icon: Icon.Sparkles,
            title: "MCP for AI assistants",
          }),
          u.jsx("p", {
            className: "lv-lead",
            children:
              "The same system, worked in plain language from Claude, ChatGPT and other assistants.",
          }),
          u.jsx(AssistantChat, {}),
          u.jsx(CheckList, {
            items: [
              "Search fares, prepare bookings, issue and change tickets",
              "Separate connections for agencies and for staff, each with its own permissions",
            ],
          }),
        ],
      }),
      u.jsxs("article", {
        "data-reveal": !0,
        className: "cv-reveal lv-card lv-span-7",
        children: [
          u.jsx(CardHead, {
            n: "03",
            icon: Icon.BookOpen,
            title: "Accounting, connected",
          }),
          u.jsx("p", {
            className: "lv-lead",
            children:
              "The app talks to the accounting system in the backend. When a ticket is issued the entries are created for it — nobody re-types a sale, and nothing waits for month-end.",
          }),
          u.jsx(BooksFlow, {}),
          u.jsx(CheckList, {
            items: [
              "Every issued ticket posts itself: a line on the day's supplier bill and an invoice for the agency, linked to each other",
              "Each agency is matched to its customer account, and two currencies are handled with managed exchange rates",
              "Posting runs on a schedule, with a log of what posted and a retry for anything that didn't",
              "A read-only accountant role, with sales, wallet and profit-and-loss reports ready to export",
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        className: "lv-span-5 lv-stack",
        children: [
          u.jsxs("article", {
            "data-reveal": !0,
            className: "cv-reveal lv-card",
            style: {
              transitionDelay: "80ms",
            },
            children: [
              u.jsx(CardHead, {
                n: "04",
                icon: Icon.Smartphone,
                title: "Mobile, not a cut-down copy",
              }),
              u.jsx("p", {
                className: "lv-lead",
                children:
                  "Agents search, compare fares, issue tickets and check the wallet from a phone, in a layout built for one thumb.",
              }),
              u.jsx(CheckList, {
                items: [
                  "Bottom navigation, with the balance always on top",
                  "Same sign-in, same wallet, same permissions as the desktop",
                ],
              }),
            ],
          }),
          u.jsxs("article", {
            "data-reveal": !0,
            className: "cv-reveal lv-card",
            style: {
              transitionDelay: "140ms",
            },
            children: [
              u.jsx(CardHead, {
                n: "05",
                icon: Icon.Network,
                title: "HR & organisational software",
              }),
              u.jsx("p", {
                className: "lv-lead",
                children:
                  "The systems the company itself runs on, implemented and joined up by the same team.",
              }),
              u.jsx(CheckList, {
                items: [
                  "Accounting and HR software set up for the whole organisation",
                  "Day-to-day tools connected, documented and supported",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export {
  LAVEEN_SCREENS,
  ScreenViewer,
  LaveenArchitecture,
  AssistantChat,
  BooksFlow,
  LaveenPanel,
  LaveenCards,
};

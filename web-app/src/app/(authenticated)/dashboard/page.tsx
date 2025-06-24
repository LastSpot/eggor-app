import CashAvailable from "./_components/CashAvailable";
import DealTable from "../_components/DealTable";
import PayoutTable from "../_components/PayoutTable";

const deals = [
  {
    id: 1,
    brand: "ShopSmart",
    cashback: 5,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-gf9TFcKoqS3LJc4I6wed1-_rTFkhJd5e1vz0lPTok3CECGGOotAMs966Qhw8cIBCiZoL830l6LYnHkjKreMw3KPUV_ttUE9VyvINP0M138UzV27mJYi0o5Dulmnp3iztpffXNSdJwAs8jc7PaMOIoK2N4ruNb-Twt1-tQdd9rUMIwmZKeNR5w5aN0Kh39Je3rBNqJvPOeHriQIinn6zdY_fVEcDLftImdEGK_oL8tKD0CvYTIf-PLFjQLRKyLn67ZBg1qdwgcgU",
    link: "#",
  },
  {
    id: 2,
    brand: "techWorld",
    cashback: 10,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcRFwljo138qGfyH9RqTd-EAklxnFabhXfu8S0JK9c1Pbwz9qONqhZJFb4A1G1by7q8lZLf_8m9CtSoHW8c9Ebl900ElyzvV1Pd-I89vYYujHGOO2hRb9I-WvhA54cX5ynY4bflcUbgZmr6kVzPiPdqFmJXCGFAdtOHMGEfUfVKkj6FKqPXAz1Z8B0VMXN-nrz8jWu2vCWzlAElFn-ciJ_JcYTMXHanKcwJcSGeQMiN25Xtrp1OkIDQFSb8TUF1Zrwrt3Hh-ovkBQ",
    link: "#",
  },
  {
    id: 3,
    brand: "FashionHub",
    cashback: 15,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvhSZ0QJbQWzHMdTfrAunUicetTm_o0rJDob2LBf7EM_aDEAOYWVTrjtyCyHJZ1MAjkVOH7Q0LeIKPbQ2nf3fRugCmHg3XxTc22_ui8uPw-UqmqSN8cqLPT9TLh80xvXTemJqLLJWWHko8Qvm9N-YZiUbiFogzngpwx_61GmO_I3MTDdbZ3gE7tjDhmOHeXByraGbfO5OInPMTH9-r-VGW64ns3OMBbIhgSAvGNCRjGEJdbMD8gAGOmh303fF3wRhMLPFMNpjiB8E",
    link: "#",
  },
  {
    id: 4,
    brand: "HomeStyle",
    cashback: 7,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCny1R4NDVfC_GmOiSPmj6VOUPrxYRj2pjaN3XfHSRHlaYmqUIkbMvEEWkXfNv4Ki9gZ7gN7NRuQeohgEHzfyGPpoUmHLX_qJqD4BImZNG_zjNN8LI69KQHiqeLoG1dL7HQqm0-NW8lEIiZAtS3tueIZDEL89EbZrkKFOJmZ_yUI9DGoR6j57EHlThFgZkAXoeTfx5hwPwC7G_cc5avMI22sJ2cyEJXeOOzWLU4IgBkBi60Xl21iOlUaJ3IICHlrLH66WW0snltkzY",
    link: "#",
  },
  {
    id: 5,
    brand: "BookNook",
    cashback: 6,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDs2tU7KBMJUZZaeCw4mlmBF49V9OVlKBndbA31GXWOS6L_2rtd9n2EaQTESkQVP8fKrvskG9FEVTtxN5sow6XpdxT3_jr204rZHK6uRr1XqBWGwi2C0LE9-0FxkYuVMvdR3okLecY4g3A-VJdjqIfhx9MXQMTW42OoI8DfXvY6so-nUgUsX6Lsxnw-5T_DiPrMn5nGQX_LpR_mMQ29dXi57d5L1KOxiY2sLk8FA-EFnfYHe8cBIzh_swdxhpz0mhfI-dhVMltAsWI",
    link: "#",
  },
  {
    id: 6,
    brand: "FitGear",
    cashback: 9,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2_CxhPpNwl-CiknyQm5UGwDmNjnoEi74XEAyCrHtEZeiEqNQZe5S1kENyLS_WaKvjuZSlWhx-VKx3v7e5KxM4eOpJANvI4X-JM37NJhu8cKpEXGNDOe7zeF6CqWhe721cvC2YA-qdCPwT9Rk_J_LtVDnRBW-GIzsEq3IZjWCTdOEihdl_u7L-feW3mhGKGKhsL2YyWaL3K9zTWgaVLcy9aLNrRMp9gl4bWiCRsZAIdMV8-hj4kthJXocfe3sAunY7E8bsltV5KJc",
    link: "#",
  },
  {
    id: 7,
    brand: "GourmetDelights",
    cashback: 4,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPkOKEdZuccAYosbdngOnRzwgykcBY3Vn7R2orXkL1NKNK0RZpDVbw7TW63W3E2kaPDGkZP3vnPxxXnu-aKAsf9wsEDKdZvLV2t98KQADReYOv7km23w-d4ZHJZRunXBErSGfF4I1Zs96uXysLXPWuNvhHvp5kSEb6IVezCFwyAAreqvwbrDBxgsSkprtzQeGe9VmDJX17i0QPV0qiESaHikwnceHzTYScqh4ZK23tEC2quLnXb0gBwn-KrN1_DojQT2GcBRFvyOM",
    link: "#",
  },
  {
    id: 8,
    brand: "PetParadise",
    cashback: 3,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvL93bKVfGi_7g7RFPVoUcuarvvt_gHfgLxwz0S9Qid1bR1DWml_603sXx2dcJPop6aAfc9wgwIvwJLQ7Jdz71dUOBtZht0Qb5h9f-kJZeDCoGCpDtm1Z2zgFStRyPLpmLB1qddPcd6HKfgRutWGYfaiRiI5ylyOyRQL5QVdtiGMCEU0mowSPJbttrhyv7pqJsvjusJFXKLppRysqdXIxB6Zz9mLoRqzAJjM9Ig9ioVCk1zwXmbjrvs70ki2aIDqXJ1xyVkbnMvtU",
    link: "#",
  },
  {
    id: 9,
    brand: "TravelTrek",
    cashback: 12,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7kcpTY9PB0puGt-2_N0batcxElRTOt_sMruSmevFYaCfpX-mOE48MKbR6yWIFw7tRA3ZUGCnaoefYWhYeiaPDjhjbSdL3HND1vYILMozcZX6odOLPtAwQNwk2pFlhO67iZv_V_W-s8LxnMI43o6rxGHoQWkfP4Rwq34cxf7zN4ISXZIqV1PGcNGe8S_KohHLdIIe3W5jTtGRpcrxPJZ952dYMo0IU5dug1uQMotiIDojmTf5NKsK4IOneTZRPS_iSJ1ndya2qncY",
    link: "#",
  },
];

const payouts = [
  {
    id: 1,
    brand: "ShopSmart",
    payout: 5,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-gf9TFcKoqS3LJc4I6wed1-_rTFkhJd5e1vz0lPTok3CECGGOotAMs966Qhw8cIBCiZoL830l6LYnHkjKreMw3KPUV_ttUE9VyvINP0M138UzV27mJYi0o5Dulmnp3iztpffXNSdJwAs8jc7PaMOIoK2N4ruNb-Twt1-tQdd9rUMIwmZKeNR5w5aN0Kh39Je3rBNqJvPOeHriQIinn6zdY_fVEcDLftImdEGK_oL8tKD0CvYTIf-PLFjQLRKyLn67ZBg1qdwgcgU",
    link: "#",
  },
  {
    id: 2,
    brand: "techWorld",
    payout: 10,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcRFwljo138qGfyH9RqTd-EAklxnFabhXfu8S0JK9c1Pbwz9qONqhZJFb4A1G1by7q8lZLf_8m9CtSoHW8c9Ebl900ElyzvV1Pd-I89vYYujHGOO2hRb9I-WvhA54cX5ynY4bflcUbgZmr6kVzPiPdqFmJXCGFAdtOHMGEfUfVKkj6FKqPXAz1Z8B0VMXN-nrz8jWu2vCWzlAElFn-ciJ_JcYTMXHanKcwJcSGeQMiN25Xtrp1OkIDQFSb8TUF1Zrwrt3Hh-ovkBQ",
    link: "#",
  },
  {
    id: 3,
    brand: "FashionHub",
    payout: 15,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvhSZ0QJbQWzHMdTfrAunUicetTm_o0rJDob2LBf7EM_aDEAOYWVTrjtyCyHJZ1MAjkVOH7Q0LeIKPbQ2nf3fRugCmHg3XxTc22_ui8uPw-UqmqSN8cqLPT9TLh80xvXTemJqLLJWWHko8Qvm9N-YZiUbiFogzngpwx_61GmO_I3MTDdbZ3gE7tjDhmOHeXByraGbfO5OInPMTH9-r-VGW64ns3OMBbIhgSAvGNCRjGEJdbMD8gAGOmh303fF3wRhMLPFMNpjiB8E",
    link: "#",
  },
  {
    id: 4,
    brand: "HomeStyle",
    payout: 7,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCny1R4NDVfC_GmOiSPmj6VOUPrxYRj2pjaN3XfHSRHlaYmqUIkbMvEEWkXfNv4Ki9gZ7gN7NRuQeohgEHzfyGPpoUmHLX_qJqD4BImZNG_zjNN8LI69KQHiqeLoG1dL7HQqm0-NW8lEIiZAtS3tueIZDEL89EbZrkKFOJmZ_yUI9DGoR6j57EHlThFgZkAXoeTfx5hwPwC7G_cc5avMI22sJ2cyEJXeOOzWLU4IgBkBi60Xl21iOlUaJ3IICHlrLH66WW0snltkzY",
    link: "#",
  },
];

export default async function Dashboard() {
  return (
    <main className="flex flex-col gap-6 max-w-7xl mx-auto p-4">
      <CashAvailable cash={10.876} />
      <DealTable deals={deals} />
      <PayoutTable payouts={payouts} />
    </main>
  );
}

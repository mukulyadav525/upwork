import { motion } from "framer-motion";
import { useState } from "react";

const expertiseCategories = [
  {
    id: "auditing-assurance",
    label: "Auditing & Assurance",
    services: [
      {
        title: "Stock Audit",
        description:
          "We conduct comprehensive stock audits to verify inventory, identify discrepancies, and ensure accurate financial reporting.",
      },
      {
        title: "Departmental Audit",
        description:
          "We perform departmental audits to evaluate the efficiency and compliance of specific business units, identifying areas for process improvement.",
      },
      {
        title: "Revenue Audit",
        description:
          "Our team conducts detailed revenue audits to ensure all income is accurately recorded and compliant with accounting standards and regulations.",
      },
      {
        title: "Concurrent Audit",
        description:
          "We perform concurrent audits in real-time to monitor transactions and internal controls continuously, allowing for immediate detection and resolution of issues.",
      },
      {
        title: "Statutory Audit",
        description:
          "We perform independent statutory audits to ensure your financial statements are accurate and comply with all legal and regulatory requirements, providing assurance to stakeholders.",
      },
      {
        title: "Compliance Audit",
        description:
          "We conduct thorough compliance audits to ensure your business adheres to all relevant laws, regulations, and internal policies, minimizing legal and financial risks.",
      },
    ],
  },
  {
    id: "sop-designing",
    label: "SOP Designing, IFC Testing & Reporting",
    services: [
      {
        title: "SOP Designing",
        description:
          "We create comprehensive Standard Operating Procedures (SOPs) to streamline workflows and boost operational efficiency.",
      },
      {
        title: "Internal Financial Testing & Reporting (ICFR)",
        description:
          "We conduct thorough ICFR testing and reporting to ensure your financial processes are effective, compliant, and transparent.",
      },
      {
        title: "Internal Controls Designing and Implementation",
        description:
          "We design and implement robust internal controls to safeguard assets, ensure data accuracy, and enhance accountability.",
      },
    ],
  },
  {
    id: "international-tax",
    label: "International Tax",
    services: [
      {
        title: "Expatriate Services",
        description:
          "We handle tax planning and compliance for expatriates, ensuring a smooth transition and adherence to all international regulations.",
      },
      {
        title: "Inbound/Outbound Investments",
        description:
          "We provide tax and regulatory advice for businesses making investments into or out of India, ensuring a streamlined and compliant process.",
      },
      {
        title: "Holding Company Jurisdiction Analysis",
        description:
          "We analyze various jurisdictions to help you select the optimal location for a holding company, minimizing tax liabilities and maximizing efficiency.",
      },
      {
        title: "Audit of Permanent Establishment",
        description:
          "We conduct audits to determine if your business activities in India constitute a Permanent Establishment (PE) and ensure compliance with tax treaty obligations.",
      },
      {
        title: "Advisory Services in relation to EPC, Royalty, FTS, etc.",
        description:
          "We offer expert tax advice on a wide range of issues, including those related to Engineering, Procurement, and Construction (EPC) contracts, royalties, and Fees for Technical Services (FTS).",
      },
      {
        title: "Analysis of Constitution of Permanent Establishment & Study on Arbitration of Profit",
        description:
          "We analyze your business activities to determine if they create a Permanent Establishment and provide a study on profit arbitration, ensuring compliance with international tax laws.",
      },
    ],
  },
  {
    id: "ifrs-gaap",
    label: "IFRS, US GAAP and INDAS",
    services: [
      {
        title: "Employee Training",
        description:
          "We provide comprehensive training to empower your team with the knowledge to manage complex accounting standards and regulatory changes.",
      },
      {
        title: "INDAS Implementation",
        description:
          "Our experts guide you through every step of the INDAS implementation process, ensuring a smooth and compliant transition for your business.",
      },
      {
        title: "Preparation of Accounts as per IFRS, US GAAP",
        description:
          "We handle the meticulous preparation of your financial accounts, ensuring they are accurate and fully compliant with IFRS and US GAAP standards.",
      },
      {
        title: "Conversion of Indian GAAP compliant accounts to IFRS or US GAAP",
        description:
          "We specialize in converting your Indian GAAP-compliant accounts to IFRS or US GAAP, ensuring a seamless and precise transition for global reporting.",
      },
      {
        title: "Advisory on Accounting Issues Related to Indian GAAP and IFRS",
        description:
          "Our team offers expert guidance and actionable solutions for a wide range of complex accounting issues related to Indian GAAP and IFRS.",
      },
    ],
  },
  {
    id: "domestic-tax",
    label: "Domestic Tax",
    services: [
      {
        title: "Corporate Tax Advisory",
        description:
          "We provide legal opinions, tax planning, and expert advice on Direct Tax Law and a range of other tax-related issues.",
      },
      {
        title: "Tax Compliance",
        description:
          "We handle the preparation of tax returns, monthly TDS compliance, and tax audits to ensure accuracy and regulatory adherence.",
      },
      {
        title: "Representation",
        description:
          "We offer comprehensive assistance with assessment proceedings, including expert representation and appearing before commissioners on your behalf.",
      },
      {
        title: "Certification & Related Services",
        description:
          "We assist in obtaining various departmental certificates and issue foreign remittance certificates to streamline your international transactions.",
      },
    ],
  },
  {
    id: "indirect-tax",
    label: "Indirect Tax",
    services: [
      {
        title: "Special Advisory Services",
        description:
          "We assist with ERP implementation for indirect tax compliance, transaction structuring, and managing refund/rebate claims.",
      },
      {
        title: "Compliances, Advisory and Litigation",
        description:
          "We handle GST audits, registration, and monthly compliance. Our experts also provide litigation services and specialized advice on GST valuation issues.",
      },
    ],
  },
  {
    id: "public-right-issue",
    label: "Public/Right Issue",
    services: [
      {
        title: "SEBI ICDR Compliant Financial Restatements",
        description:
          "Preparation of restated financial information as required under SEBI (ICDR) Regulations",
      },
      {
        title: "SEBI ICDR Compliant Proforma Financial Statements",
        description:
          "Preparation of proforma financial statements as required under SEBI (ICDR) Regulations",
      },
      {
        title: "Independent Chartered Accountant Certifications",
        description:
          "Preparation and signing of certificates as Independent Chartered Accountant required by SEBI and BRLMs",
      },
      {
        title: "Assistance with Offer Document (Circle-Up Exercise)",
        description:
          "Assisting company in circle up exercise of offer documents as required by BRLMs",
      },
    ],
  },
  {
    id: "risk-advisory",
    label: "Risk Advisory",
    services: [
      {
        title: "Forensic Services",
        description:
          "We specialize in fraud investigation and risk assessment. Our team conducts financial and physical forensics to uncover irregularities, helping you safeguard assets and mitigate future risks.",
      },
      {
        title: "Business Advisory Services",
        description:
          "We streamline your operations with receivable analysis, operational audits, and fixed asset management. We also provide expert business valuation, SOP development, and full-scale due diligence.",
      },
    ],
  },
  {
    id: "valuation",
    label: "Valuation",
    services: [
      {
        title: "Business Valuation and Merchant Banker Valuation",
        description:
          "We provide detailed valuations of businesses and assets for transactions and capital market activities, including public offerings.",
      },
      {
        title: "Valuation under FEMA, Income Tax, and Companies Act",
        description:
          "Our services ensure your valuations are fully compliant with regulations from FEMA, Income Tax, and the Companies Act.",
      },
      {
        title: 'Purchase Price Allocation ("PPA") Report',
        description:
          "We prepare comprehensive PPA reports for M&A, allocating the purchase price to tangible and intangible assets for accurate financial reporting.",
      },
      {
        title: "Financial Instruments Valuation",
        description:
          "We offer expert valuation for a wide range of financial instruments, from equity shares to complex debentures.",
      },
    ],
  },
];

const OurExpertise = () => {
  const [activeTab, setActiveTab] = useState(expertiseCategories[0].id);

  const activeCategory = expertiseCategories.find((cat) => cat.id === activeTab);

  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-4">
            Our <span className="text-mrm-blue">Expertise</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-16 bg-slate-50 p-4 rounded-2xl"
        >
          {expertiseCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-6 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                activeTab === category.id
                  ? "bg-mrm-blue text-white shadow-md"
                  : "bg-white text-foreground hover:bg-gray-100"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Active Category Title */}
        <div className="relative h-16 mb-12 flex items-center justify-center">
          <motion.h3
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-3xl font-serif text-center text-foreground absolute"
          >
            {activeCategory?.label}
          </motion.h3>
        </div>

        {/* Service Cards Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {activeCategory?.services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer border border-transparent hover:border-mrm-blue/20"
            >
              <h4 className="text-lg md:text-xl font-serif mb-3 text-foreground group-hover:text-mrm-blue transition-colors">
                {service.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OurExpertise;

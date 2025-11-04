import React, {useEffect, useRef, useState} from "react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useInView} from "react-intersection-observer";
import DarkLightButton from "./DarkLightButton"; // import your button

gsap.registerPlugin(ScrollTrigger);

const chartConfigs = [
  {
    data: [
      {name: "Monthly Organic Visitors", before: 500, after: 2140},
      {name: "Leads Generated/Month", before: 5, after: 64},
      {name: "First Page Keywords", before: 8, after: 142},
      {name: "Search Visibility Score", before: 25, after: 85},
    ],
    context: "SEO",
  },
  {
    data: [
      {name: "Conversion Rate (%)", before: 1.8, after: 4.5},
      {name: "Sales/Month", before: 9, after: 96},
      {name: "Page Speed Score (0-100)", before: 35, after: 92},
      {name: "Mobile Traffic (%)", before: 35, after: 68},
    ],
    context: "Performance",
  },
  {
    data: [
      {name: "Potential Customers Reached (%)", before: 65, after: 98},
      {name: "Legal Compliance Score", before: 45, after: 95},
      {name: "User Satisfaction Score", before: 52, after: 94},
      {name: "Repeat Visitors (%)", before: 22, after: 61},
    ],
    context: "Accessibility",
  },
];

const chartScreenStyles =
  "w-screen h-screen shrink-0 flex items-center justify-center slide flex-col";
const chartBarStyles =
  "w-[1250px] h-[820px] flex flex-wrap flex-shrink-0 justify-between content-between pt-10";

const MetricChart = ({data, context}) => (
  <div className='h-96 basis-1/4 min-w-[600px] relative'>
    <ResponsiveContainer width='100%' height={380}>
      <BarChart data={data} margin={{top: 10, right: 20, bottom: 10, left: 0}}>
        <CartesianGrid strokeDasharray='3 3' stroke='var(--chart-grid)' />
        <XAxis
          dataKey='name'
          stroke='var(--chart-axis)'
          tick={{fill: "var(--chart-axis)"}}
        />
        <YAxis stroke='var(--chart-axis)' />
        <Tooltip
          cursor={{fill: "var(--chart-cursor)"}}
          contentStyle={{
            backgroundColor: "var(--chart-tooltip-bg)",
            border: "none",
            color: "var(--chart-tooltip-text)",
          }}
          formatter={(value, name) => [
            value,
            name === "before" ? `Before ${context}` : `After ${context}`,
          ]}
        />
        <Legend
          formatter={(value) =>
            value === "before" ? `Before ${context}` : `After ${context}`
          }
        />
        <Bar dataKey='before' fill='var(--chart-bar)' />
        <Bar dataKey='after' fill='var(--chart-bar-secondary)' />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const ChartSection = ({chartData, context}) => (
  <div className={chartScreenStyles}>
    <h1 className='text-5xl soft-text-h1 leading-normal tracking-wide text-center text-[#121212] dark:text-[#fffafa]'>
      {context} Optimization
    </h1>
    <FadeInParagraph>
      <div className={chartBarStyles}>
        {chartData.map((dataItem, i) => (
          <MetricChart key={i} data={[dataItem]} context={context} />
        ))}
      </div>
    </FadeInParagraph>
  </div>
);

const FadeInParagraph = ({children}) => {
  const {ref, inView} = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <span
      ref={ref}
      className={`fade-in ${inView ? "visible" : ""}`}
      style={{display: "block", marginRight: "5rem"}}>
      {children}
    </span>
  );
};

const Metrics = () => {
  const triggerRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Horizontal scroll setup
    const totalScroll = sectionRef.current.scrollWidth - window.innerWidth;
    const hScroll = gsap.fromTo(
      sectionRef.current,
      {x: 0},
      {
        x: -totalScroll,
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${totalScroll}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
        },
      }
    );
    return () => hScroll.kill();
  }, []);

  useEffect(() => {
    // Update chart CSS variables whenever dark mode changes
    const updateChartColors = () => {
      const isDark = document.documentElement.classList.contains("dark");

      if (isDark) {
        document.documentElement.style.setProperty("--chart-bar", "#fffafa");
        document.documentElement.style.setProperty("--chart-grid", "#fffafa");
        document.documentElement.style.setProperty(
          "--chart-bar-secondary",
          "#5b0000"
        );
        document.documentElement.style.setProperty("--chart-axis", "#fffafa");
        document.documentElement.style.setProperty(
          "--chart-tooltip-bg",
          "#111"
        );
        document.documentElement.style.setProperty(
          "--chart-tooltip-text",
          "#fffafa"
        );
        document.documentElement.style.setProperty(
          "--chart-cursor",
          "#ffffff10"
        );
      } else {
        document.documentElement.style.setProperty("--chart-bar", "#1d1d1d");
        document.documentElement.style.setProperty(
          "--chart-bar-secondary",
          "#5B0000"
        );
        document.documentElement.style.setProperty("--chart-axis", "#121212");
        document.documentElement.style.setProperty("--chart-grid", "#12121275");
        document.documentElement.style.setProperty(
          "--chart-tooltip-bg",
          "#fffafa"
        );
        document.documentElement.style.setProperty(
          "--chart-tooltip-text",
          "#121212"
        );
        document.documentElement.style.setProperty(
          "--chart-cursor",
          "#12121210"
        );
      }
    };

    updateChartColors();

    const observer = new MutationObserver(updateChartColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id='metrics' className='font-bodoni flex flex-col'>
      <div className='hidden'>
        <DarkLightButton />
      </div>
      <h2 className='text-5xl text-center soft-text-h1 leading-normal tracking-wide mb-20 text-[#121212] dark:text-[#fffafa]'>
        <FadeInParagraph>
          Why SEO, Accessibility, and Performance <br /> Define the Growth of
          Modern Brands.
        </FadeInParagraph>
      </h2>
      <div ref={triggerRef}>
        <div className='flex flex-nowrap' ref={sectionRef}>
          {chartConfigs.map((config, index) => (
            <ChartSection
              key={index}
              chartData={config.data}
              context={config.context}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;

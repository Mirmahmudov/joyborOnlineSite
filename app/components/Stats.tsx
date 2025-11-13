import React from "react";
import CountUp from "react-countup";

const Stats = () => {
  return (
    <>
      <section className="grid grid-cols-4 gap-6 text-center py-10">
        <div>
          <div className="text-3xl font-bold">
            <CountUp duration={2.5} enableScrollSpy end={800} />
          </div>
          <p className="text-gray-500 dark:text-gray-400">Yotoqxonalar</p>
        </div>
        <div>
          <div className="text-3xl font-bold">
            <CountUp duration={2.5} enableScrollSpy end={100} />
          </div>
          <p className="text-gray-500 dark:text-gray-400">Ijara Xonadonlar</p>
        </div>
        <div>
          <div className="text-3xl font-bold">
            <CountUp duration={2.5} enableScrollSpy end={16550} />
          </div>
          <p className="text-gray-500 dark:text-gray-400">Talabalar</p>
        </div>
        <div>
          <div className="text-3xl font-bold">
            <CountUp duration={2.5} enableScrollSpy end={24} />
            /7
          </div>
          <p className="text-gray-500 dark:text-gray-400">
            Ishonchli Platforma
          </p>
        </div>
      </section>{" "}
    </>
  );
};

export default Stats;

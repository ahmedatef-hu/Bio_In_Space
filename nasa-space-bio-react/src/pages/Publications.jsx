import { useEffect, useRef } from 'react';
import Header from '../components/layouts/Header';
import Footer from '../components/layouts/Footer';
import SpaceBackground from '../components/layouts/SpaceBackground';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const Publications = () => {
  const researchChartRef = useRef(null);
  const timelineChartRef = useRef(null);
  const topicsChartRef = useRef(null);
  const researchChartInstance = useRef(null);
  const timelineChartInstance = useRef(null);
  const topicsChartInstance = useRef(null);

  const publicationsData = [
    {
      id: 1,
      title: "Effects of Microgravity on Human Bone Density",
      authors: "Smith, J., Johnson, A., Williams, B.",
      year: 2023,
      field: "microgravity",
      abstract: "This study examines the long-term effects of microgravity on human bone density during extended space missions.",
      keywords: ["microgravity", "bone density", "human physiology"]
    },
    {
      id: 2,
      title: "Plant Growth in Space: Challenges and Solutions",
      authors: "Brown, M., Davis, K., Miller, R.",
      year: 2022,
      field: "plants",
      abstract: "Investigating the challenges of growing plants in microgravity and potential solutions for sustainable space agriculture.",
      keywords: ["plants", "space agriculture", "microgravity"]
    },
    {
      id: 3,
      title: "Radiation Shielding Technologies for Deep Space Missions",
      authors: "Wilson, E., Anderson, P., Taylor, S.",
      year: 2023,
      field: "radiation",
      abstract: "Evaluation of advanced radiation shielding materials for protecting astronauts during deep space exploration.",
      keywords: ["radiation", "shielding", "space exploration"]
    },
    {
      id: 4,
      title: "Cardiovascular Adaptations in Microgravity",
      authors: "Lee, C., Martin, T., Garcia, M.",
      year: 2021,
      field: "human",
      abstract: "Study of cardiovascular system adaptations in astronauts during and after long-duration spaceflight.",
      keywords: ["human physiology", "cardiovascular", "microgravity"]
    },
    {
      id: 5,
      title: "Microbial Behavior in Space Environments",
      authors: "Gonzalez, R., Kim, S., Patel, N.",
      year: 2022,
      field: "microbiology",
      abstract: "Analysis of microbial behavior and mutation rates in space conditions.",
      keywords: ["microbiology", "space environment", "mutations"]
    },
    {
      id: 6,
      title: "Nutritional Requirements for Long-Term Space Missions",
      authors: "Chen, L., Wilson, K., Martinez, J.",
      year: 2021,
      field: "human",
      abstract: "Assessment of nutritional needs and dietary solutions for astronauts on extended space missions.",
      keywords: ["nutrition", "human health", "space missions"]
    }
  ];

  useEffect(() => {
    // Initialize charts
    if (researchChartRef.current) {
      const ctx = researchChartRef.current.getContext('2d');
      researchChartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Microgravity', 'Radiation', 'Plants', 'Human Biology', 'Microbiology'],
          datasets: [{
            label: 'Number of Publications',
            data: [12, 8, 15, 10, 5],
            backgroundColor: [
              'rgba(108, 99, 255, 0.7)',
              'rgba(0, 180, 216, 0.7)',
              'rgba(46, 213, 115, 0.7)',
              'rgba(255, 71, 87, 0.7)',
              'rgba(255, 165, 2, 0.7)'
            ],
            borderColor: [
              'rgba(108, 99, 255, 1)',
              'rgba(0, 180, 216, 1)',
              'rgba(46, 213, 115, 1)',
              'rgba(255, 71, 87, 1)',
              'rgba(255, 165, 2, 1)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: 'rgba(255, 255, 255, 0.7)' }
            },
            x: {
              grid: { display: false },
              ticks: { color: 'rgba(255, 255, 255, 0.7)' }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    if (timelineChartRef.current) {
      const ctx = timelineChartRef.current.getContext('2d');
      timelineChartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
          datasets: [{
            label: 'Publications',
            data: [5, 7, 8, 12, 15, 18],
            borderColor: 'rgba(108, 99, 255, 1)',
            backgroundColor: 'rgba(108, 99, 255, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: 'rgba(255, 255, 255, 0.7)' }
            },
            x: {
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: 'rgba(255, 255, 255, 0.7)' }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    if (topicsChartRef.current) {
      const ctx = topicsChartRef.current.getContext('2d');
      topicsChartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Human Health', 'Plant Biology', 'Radiation', 'Microgravity', 'Other'],
          datasets: [{
            data: [30, 25, 20, 20, 5],
            backgroundColor: [
              'rgba(255, 71, 87, 0.8)',
              'rgba(46, 213, 115, 0.8)',
              'rgba(0, 180, 216, 0.8)',
              'rgba(108, 99, 255, 0.8)',
              'rgba(255, 165, 2, 0.8)'
            ],
            borderColor: [
              'rgba(255, 71, 87, 1)',
              'rgba(46, 213, 115, 1)',
              'rgba(0, 180, 216, 1)',
              'rgba(108, 99, 255, 1)',
              'rgba(255, 165, 2, 1)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: { color: 'rgba(255, 255, 255, 0.7)' }
            }
          }
        }
      });
    }

    // Cleanup
    return () => {
      if (researchChartInstance.current) researchChartInstance.current.destroy();
      if (timelineChartInstance.current) timelineChartInstance.current.destroy();
      if (topicsChartInstance.current) topicsChartInstance.current.destroy();
    };
  }, []);

  return (
    <div className="publications-page min-h-screen bg-darker text-light">
      <SpaceBackground />
      <Header />

      <main className="publications-container max-w-[1400px] mx-auto my-24 px-8">
        <h1 className="page-title text-center mb-10 text-secondary text-5xl">
          NASA Biology Publications Explorer
        </h1>

        {/* Search and Filters */}
        <section className="search-filters bg-dark/70 rounded-xl p-6 px-8 mb-12 border border-primary/20 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
          <div className="search-bar relative max-w-[800px] mx-auto mb-6">
            <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-primary text-lg"></i>
            <input
              type="text"
              placeholder="Search publications by title, abstract, or keywords..."
              className="w-full py-4 pl-12 pr-4 bg-white/[0.08] border border-primary/30 rounded-lg text-white text-base transition-all duration-300 focus:outline-none focus:border-primary focus:shadow-[0_0_0_2px_rgba(108,99,255,0.2)] focus:bg-primary/10 placeholder:text-white/50"
            />
          </div>

          <div className="filter-group flex gap-4 justify-center flex-wrap mt-6">
            <select className="py-3 px-6 bg-primary/15 border border-primary/30 rounded-lg text-white text-sm cursor-pointer transition-all duration-300 min-w-[180px] text-left appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%236463ff%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-no-repeat bg-[right_1rem_center] bg-[length:1em] pr-10 hover:bg-primary/25 hover:border-primary focus:outline-none focus:shadow-[0_0_0_2px_rgba(108,99,255,0.2)]">
              <option value="">All Research Fields</option>
              <option value="microgravity">Microgravity</option>
              <option value="plants">Plant Biology</option>
              <option value="radiation">Radiation</option>
              <option value="human">Human Biology</option>
              <option value="microbiology">Microbiology</option>
            </select>

            <select className="py-3 px-6 bg-primary/15 border border-primary/30 rounded-lg text-white text-sm cursor-pointer transition-all duration-300 min-w-[180px] text-left appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%236463ff%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-no-repeat bg-[right_1rem_center] bg-[length:1em] pr-10 hover:bg-primary/25 hover:border-primary focus:outline-none focus:shadow-[0_0_0_2px_rgba(108,99,255,0.2)]">
              <option value="">All Years</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019</option>
            </select>

            <button className="py-3 px-8 bg-gradient-to-r from-primary to-secondary border-none font-medium text-center inline-flex items-center justify-center gap-2 min-w-auto rounded-lg text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(108,99,255,0.3)]">
              <i className="fas fa-filter text-sm"></i>
              Apply Filters
            </button>
          </div>
        </section>

        {/* Dashboard */}
        <section className="dashboard grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="dashboard-card">
            <h2>Research Areas</h2>
            <canvas ref={researchChartRef}></canvas>
          </div>

          <div className="dashboard-card">
            <h2>Publications Timeline</h2>
            <canvas ref={timelineChartRef}></canvas>
          </div>

          <div className="dashboard-card">
            <h2>Topics Distribution</h2>
            <canvas ref={topicsChartRef}></canvas>
          </div>
        </section>

        {/* Publications List */}
        <section className="publications-list">
          <h2 className="text-3xl text-white mb-8">Recent Publications</h2>
          <div className="publications-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicationsData.map((pub) => (
              <div
                key={pub.id}
                className="publication-card bg-dark/70 border border-primary/20 rounded-xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
              >
                <h3 className="text-white text-xl mb-3 font-semibold">{pub.title}</h3>
                <div className="publication-meta flex justify-between text-white/60 text-sm mb-4">
                  <span>{pub.authors}</span>
                  <span>{pub.year}</span>
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">{pub.abstract}</p>
                <div className="publication-field inline-block py-1 px-3 bg-primary/20 text-primary text-xs rounded-full border border-primary/30">
                  {pub.field}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Publications;

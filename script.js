function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.classList.toggle("active");
}

// Bar Chart
var options = {
  series: [
    {
      name: "Satış Adeti",
      data: [10, 22, 45, 17, 33, 36, 29, 23, 14, 41, 56, 29],
    },
  ],
  chart: {
    height: 350,
    type: "bar",
    toolbar: {
      show: false,
    },
  },
  colors: ["#00a2ffff"],
  plotOptions: {
    bar: {
      borderRadius: 10,
      dataLabels: {
        position: "top",
      },
    },
  },
  dataLabels: {
    enabled: true,
    formatter: function (val) {
      return val;
    },
    offsetY: -20,
    style: {
      fontSize: "12px",
      colors: ["#ffffffff"],
    },
  },

  xaxis: {
    categories: [
      "Oca",
      "Şub",
      "Mar",
      "Nis",
      "May",
      "Haz",
      "Tem",
      "Ağu",
      "Eyl",
      "Eki",
      "Kas",
      "Ara",
    ],

    position: "top",
    labels: {
      style: {
        colors: "#ffffffff",
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    crosshairs: {
      fill: {
        type: "gradient",
        gradient: {
          colorFrom: "#ffffffff",
          colorTo: "#0077ffff",
          stops: [0, 100],
          opacityFrom: 0.4,
          opacityTo: 0.5,
        },
      },
    },
    tooltip: {
      enabled: true,
    },
  },
  yaxis: {
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      show: false,
      formatter: function (val) {
        return val;
      },
    },
  },
  title: {
    text: "Aylık Satış Grafiği",
    floating: true,
    offsetY: 330,
    align: "center",
    style: {
      color: "#ffffffff",
    },
  },
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();

// Donut Chart
var options = {
  series: [44, 55, 41, 17, 15],
  chart: { height: 450, width: 450, type: "donut" },
  plotOptions: {
    pie: {
      startAngle: -90,
      endAngle: 270,
    },
  },
  labels: ["Elektronik", "Ayakkabı", "Giyim", "Ev & Yaşam", "Diğer"],
  dataLabels: {
    enabled: false,
  },
  fill: {
    type: "gradient",
  },
  legend: {
    position: "right",
    offsetX: -150,
    offsetY: 50,
    labels: {
      colors: "#ffffff",
    },
    formatter: function (val, opts) {
      return val + " - " + opts.w.globals.series[opts.seriesIndex];
    },
  },
  title: {
    text: "Kategorilere Göre Satışlar",
    style: {
      color: "#ffffff",
      fontSize: "16px",
      textAlign: "center",
    },
  },
  colors: ["#00d4ff", "#0077ff", "#0044cc", "#001a66", "#00aaff"],
  responsive: [
    {
      breakpoint: 1024,
      options: {
        chart: {
          width: 400,
          height: 400,
        },
        legend: {
          position: "bottom",
          textAlign: "center",
          offsetX: 0,
          offsetY: 0,
        },
      },
    },
  ],
};

var chart = new ApexCharts(document.querySelector("#donut-chart"), options);
chart.render();

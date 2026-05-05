/**
 * ---------------------------------------
 * This demo was created using amCharts 5.
 *
 * For more information visit:
 * https://www.amcharts.com/
 *
 * Documentation is available at:
 * https://www.amcharts.com/docs/v5/
 * ---------------------------------------
 */

// Create root element
// https://www.amcharts.com/docs/v5/getting-started/#Root_element
var root = am5.Root.new("chartdiv");

// Create custom theme...
var myTheme = am5.Theme.new(root);

// ... no stroke and fill on zero level
myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth0"]).setAll({
  strokeOpacity: 0,
  fillOpacity: 0,
});

// ... thick stroke and full opacity on first level
myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth1"]).setAll({
  strokeWidth: 5,
  fillOpacity: 0.5,
  stroke: am5.color(0x000000),
});

// ... no fill and thin stroke on second level
myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth2"]).setAll({
  fillOpacity: 0.5,
  strokeWidth: 1,
  stroke: am5.color(0x000000),
});

// ... no fill and thin stroke on second level
myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth3"]).setAll({
  fillOpacity: 0.5,
  strokeWidth: 1,
  stroke: am5.color(0x000000),
});

// ... no fill and thin stroke on second level
myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth4"]).setAll({
  fillOpacity: 0.5,
  strokeWidth: 1,
  stroke: am5.color(0x000000),
});

myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth5"]).setAll({
  fillOpacity: 0.5,
  strokeWidth: 1,
  stroke: am5.color(0x000000),
});

myTheme.rule("Polygon", ["hierarchy", "node", "shape", "depth6"]).setAll({
  fillOpacity: 0.5,
  strokeWidth: 1,
  stroke: am5.color(0x000000),
});

//  ... by default last lever is not clickable, but we change it here, so, add pointer on the last level
myTheme.rule("HierarchyNode", ["last"]).setAll({
  cursorOverStyle: "pointer",
});

// ... set global settings for all labels
myTheme.rule("Label", ["node"]).setAll({
  fontSize: 11,
  minScale: 0.7,
});

// ... hide label of zero level
myTheme.rule("Label", ["node", "depth0"]).setAll({
  forceHidden: true,
});

// ... hide label of first level
myTheme.rule("Label", ["node", "depth1"]).setAll({
  forceHidden: true,
});

// Set themes
// https://www.amcharts.com/docs/v5/concepts/themes/
root.setThemes([am5themes_Animated.new(root), myTheme]);

// Prepare data

var data = {
  children: [
    {
      name: "People",
      children: [
        {
          id: "People",
          cat: "People",
          title: "Founder, General Partner",
          population: 10,
          name: "Patri Friedman",
          children: [
            {
              name: "Seasteading Institute",
              cat: "Founder",
              population: 5,
            },
            {
              name: "Charter Cities Institute",
              cat: "Consultant To",
              population: 5,
            },
            {
              name: "Milton Friedman",
              cat: "Grandfather",
              population: 5,
            },
            {
              name: "David Friedman",
              cat: "Father",
              population: 5,
            },
            {
              name: "Peter Thiel",
              cat: "Funded By",
              population: 5,
            },
            {
              name: "Ephemerisle Floating Island Festival",
              cat: "Created",
              population: 5,
            },
            {
              name: "Future Cities Development Corporation",
              cat: "Other Venture",
              population: 5,
            },
          ],
        },
        {
          id: "People",
          cat: "People",
          name: "Bradford Cross",
          title: "Partner",
          population: 8,
        },
        {
          id: "People",
          cat: "People",
          name: "Naval Ravikant",
          title: "Advisor",
          population: 3,
        },
        {
          id: "People",
          cat: "People",
          name: "Jonathan Swanson",
          title: "Advisor",
          population: 3,
        },
        {
          id: "People",
          cat: "People",
          name: "Michael Gibson",
          title: "Advisor",
          population: 3,
        },
        {
          id: "People",
          cat: "People",
          name: "Balaji Srinivasan",
          title: "Advisor",
          population: 3,
        },
        {
          id: "People",
          cat: "People",
          name: "Dakin Sloss",
          title: "Advisor",
          population: 3,
        },
        {
          id: "People",
          cat: "People",
          name: "Taavi Kotka",
          title: "Advisor",
          population: 3,
        },
        {
          id: "People",
          cat: "People",
          name: "Tom Bell",
          title: "Advisor",
          population: 3,
        },
      ],
    },

    {
      name: "Portfolio City Projects",
      children: [
        {
          id: "AC",
          cat: "Portfolio",
          name: "Alpha City",
          population: 5,
        },
        {
          id: "PH",
          cat: "Portfolio",
          name: "Próspera, Honduras",
          population: 5,
        },
        {
          id: "IT",
          cat: "Portfolio",
          name: "Itana, Talent City, Nigeria",
          population: 5,
        },
        {
          id: "YD",
          cat: "Portfolio",
          name: "Yung Drung CIty, South Asia",
          population: 5,
        },
        {
          id: "PN",
          cat: "Portfolio",
          population: 5,
          name: "Praxis Nation",
          children: [
            {
              name: "Dryden Brown",
              cat: "Founder",
              population: 5,
            },
            {
              name: "Digital Nation / Greenland",
              cat: "Proposed Location",
              population: 5,
            },
            {
              name: "2019",
              cat: "Year Founded",
              population: 5,
            },
            {
              name: "authoritarian fascism",
              cat: "Stated Ideal Governance",
              population: 5,
            },
            {
              name: "Ayn Rand",
              cat: "Inspirational Authors",
              population: 5,
            },
            {
              name: "NYC",
              cat: "Current Office Location",
              population: 5,
            },
            {
              name: "Joe Lonsdale",
              cat: "Other Investors",
              population: 5,
            },
            {
              name: "Balaji Srinivasan",
              cat: "Other Investors",
              population: 5,
            },
            {
              name: "Paradigm Operations",
              cat: "Other Investors",
              population: 5,
            },
            {
              cat: "Other Investors",
              population: 5,
              name: "Alameda Research (Sam Bankman-Fried)",
            },
            {
              cat: "Other Investors",
              population: 5,
              name: "Apollo Projects (Sam Altman)",
            },
            {
              cat: "Other Investors",
              population: 5,
              name: "Winklevoss Capital Management",
            },
          ],
        },
        {
          id: "SF",
          cat: "Portfolio",
          name: "Small Farm Cities, Africa",
          population: 5,
        },
        {
          id: "AA",
          cat: "Portfolio",
          name: "Afropolitan, Africa",
          population: 5,
        },
        {
          id: "MP",
          cat: "Portfolio",
          name: "Metropolis, Palau",
          population: 5,
        },
      ],
    },

    {
      name: "Universities/Alma Maters",
      children: [
        {
          id: "SF",
          cat: "Alma Maters",
          name: "Stanford",
          population: 10,
        },
        {
          id: "HM",
          cat: "Alma Maters",
          name: "Harvey Mudd",
          population: 3,
        },
        {
          id: "UB",
          cat: "Alma Maters",
          name: "UC Berkeley",
          population: 3,
        },
        {
          id: "VP",
          cat: "Alma Maters",
          name: "Virginia Polytechnic Institute",
          population: 3,
        },
        {
          id: "DT",
          cat: "Alma Maters",
          name: "Dartmouth",
          population: 3,
        },
        {
          id: "YL",
          cat: "Alma Maters",
          name: "Yale",
          population: 3,
        },
        {
          id: "OX",
          cat: "Alma Maters",
          name: "Oxford",
          population: 3,
        },
        {
          id: "TT",
          cat: "Alma Maters",
          name: "Tallinn University of Technology",
          population: 3,
        },
        {
          id: "UC",
          cat: "Alma Maters",
          name: "University of Chicago",
          population: 3,
        },
      ],
    },

    {
      name: "Company Founders/Affiliates",
      children: [
        {
          id: "PR",
          cat: "Company Affiliates",
          name: "Prismatic",
          population: 5,
        },
        {
          id: "AL",
          cat: "Company Affiliates",
          name: "AngelList",
          population: 5,
        },
        {
          id: "UB",
          cat: "Company Affiliates",
          name: "Uber",
          population: 2,
        },
        {
          id: "GO",
          cat: "Company Affiliates",
          name: "Google",
          population: 2,
        },
        {
          id: "TW",
          cat: "Company Affiliates",
          name: "Twitter",
          population: 2,
        },
        {
          id: "YM",
          cat: "Company Affiliates",
          name: "Yammer",
          population: 2,
        },
        {
          id: "EP",
          cat: "Company Affiliates",
          name: "Epinions",
          population: 2,
        },
        {
          id: "TT",
          cat: "Company Affiliates",
          name: "Thumbtack",
          population: 2,
        },
        {
          id: "AT",
          cat: "Company Affiliates",
          name: "Athena",
          population: 2,
        },
        {
          id: "CB",
          cat: "Company Affiliates",
          name: "Coinbase",
          population: 5,
        },
        {
          id: "CO",
          cat: "Company Affiliates",
          name: "Counsyl",
          population: 2,
        },
        {
          id: "TP",
          cat: "Company Affiliates",
          name: "Teleport",
          population: 2,
        },
        {
          id: "CC",
          cat: "Company Affiliates",
          name: "Coin Center",
          population: 2,
        },
        {
          id: "TS",
          cat: "Company Affiliates",
          name: "Tachyus",
          population: 2,
        },
        {
          id: "PE",
          cat: "Company Affiliates",
          name: "ProudEngineers",
          population: 2,
        },
        {
          id: "OG",
          cat: "Company Affiliates",
          name: "OpenGov",
          population: 2,
        },
      ],
    },

    {
      name: "Affiliated Political Orgs",
      children: [
        {
          id: "CC",
          cat: "Political Organizations",
          name: "California Common Sense",
          population: 5,
        },
        {
          id: "CI",
          cat: "Political Organizations",
          name: "Cato Institute",
          population: 5,
        },
        {
          id: "IDG",
          cat: "Political Organizations",
          name: "Institute for Decentralized Governance",
          population: 5,
        },
      ],
    },

    {
      name: "Affiliated Development Projects",
      children: [
        {
          id: "SI",
          cat: "Affiliated Development Projects",
          name: "Seasteading Institute",
          population: 10,
        },
        {
          id: "CCI",
          cat: "Affiliated Development Projects",
          name: "Charter Cities Institute",
          population: 8,
        },
        {
          id: "FCD",
          cat: "Affiliated Development Projects",
          name: "Future Cities Development",
          population: 8,
        },
        {
          id: "SS",
          cat: "Affiliated Development Projects",
          name: "Startup Societies Foundation",
          population: 8,
        },
        {
          id: "EF",
          cat: "Affiliated Development Projects",
          name: "Ephemerisle Festival",
          population: 5,
        },
        {
          id: "ee",
          cat: "Affiliated Development Projects",
          name: "e-Estonia",
          population: 5,
        },
        {
          id: "FPC",
          cat: "Affiliated Development Projects",
          name: "Free Private Cities",
          population: 3,
        },
      ],
    },

    {
      name: "Affiliated VC",
      children: [
        {
          id: "SQ",
          cat: "Affiliated Venture Capital",
          name: "Sequoia Capital",
          population: 10,
        },
        {
          id: "PA",
          cat: "Affiliated Venture Capital",
          name: "Palantir",
          population: 10,
        },
        {
          id: "AH",
          cat: "Affiliated Venture Capital",
          population: 10,
          name: "Andreessen Horowitz (a16z)",
          children: [
            {
              name: "Marc Andreessen",
              cat: "a16z Founder",
              population: 10,
            },
            {
              name: "Ben Horowitz",
              cat: "a16z Founder",
              population: 10,
            },
            {
              name: "Chris Dixon",
              cat: "a16z General Partner",
              population: 5,
            },
            {
              name: "Katherine Boyle",
              cat: "a16z General Partner",
              population: 5,
            },
            {
              name: "California Forever",
              population: 5,
              cat: "a16z Investment",
              children: [
                {
                  name: "Marc Andreessen",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Chris Dixon",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Reid Hoffman",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Laurene Powell-Jobs",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Patrick & John Collison",
                  cat: "California Forever Investor",
                  population: 5,
                  children: [
                    {
                      name: "Stripe",
                      cat: "Companies",
                      population: 5,
                    },
                    {
                      name: "The Long Now",
                      cat: "The Long Now Board Member",
                      population: 5,
                      children: [
                        {
                          name: "Stewart Brand",
                          cat: "The Long Now Co-Founder & Board Member",
                          population: 9,
                        },
                        {
                          name: "Esther Dyson",
                          cat: "The Long Now Board Member",
                          population: 5,
                        },
                        {
                          name: "Kevin Kelly",
                          cat: "The Long Now Board Member",
                          population: 5,
                        },
                        {
                          name: "Patrick Collison",
                          cat: "The Long Now Board Member",
                          population: 5,
                        },
                        {
                          name: "Brian Eno",
                          cat: "The Long Now Co-Founder & Board Member",
                          population: 9,
                        },
                        {
                          name: "David Eagelman",
                          cat: "The Long Now Co-Founder & Board Member",
                          population: 9,
                        },
                      ],
                    },
                  ],
                },
                {
                  name: "Michael Moritz",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Nat Friedman",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Daniel Gross",
                  cat: "California Forever Investor",
                  population: 5,
                },
                {
                  name: "Jan Sramek",
                  cat: "California Forever CEO",
                  population: 10,
                },
              ],
            },
          ],
        },
        {
          id: "DC",
          cat: "Affiliated Venture Capital",
          name: "DCVC",
          population: 5,
        },
        {
          id: "GC",
          cat: "Affiliated Venture Capital",
          name: "Google Capital",
          population: 5,
        },
        {
          id: "TG",
          cat: "Affiliated Venture Capital",
          name: "Tiger Global",
          population: 5,
        },
        {
          id: "TC",
          cat: "Affiliated Venture Capital",
          name: "Thiel Capital",
          population: 5,
        },
        {
          id: "15",
          cat: "Affiliated Venture Capital",
          name: "1517 Fund",
          population: 5,
        },
        {
          id: "PM",
          cat: "Affiliated Venture Capital",
          name: "Prime Movers Lab",
          population: 5,
        },
      ],
    },
  ],
};

// Group small countries into Others
am5.array.each(data.children, function (continent) {
  var others = {
    name: "Others",
    id: "Others",
    population: 0,
  };

  for (var i = continent.children.length - 1; i >= 0; i--) {
    var country = continent.children[i];
    if (country.population < 1) {
      others.population += country.population;
      am5.array.remove(continent.children, country);
    }
  }
  continent.children.push(others);
});

// Create series
// https://www.amcharts.com/docs/v5/charts/hierarchy/#Adding
var series = root.container.children.push(
  am5hierarchy.VoronoiTreemap.new(root, {
    paddingLeft: 5,
    paddingRight: 5,
    paddingTop: 5,
    paddingBottom: 5,
    singleBranchOnly: true,
    downDepth: 2,
    upDepth: 0,
    initialDepth: 2,
    valueField: "population",
    categoryField: "name",
    childDataField: "children",
    idField: "name",
    type: "polygon",
    cornerCount: 120,
  }),
);

//This is what is displayed on mouseover
series.nodes.template.set("tooltipText", "{name}");

// Show full name if polygon is big and only the id if its small
series.labels.template.adapters.add("x", function (x, target) {
  var dataItem = target.dataItem;
  if (dataItem) {
    var polygon = dataItem.get("polygon");
    if (polygon) {
      var minX = polygon.getPrivate("minX", 0);
      var maxX = polygon.getPrivate("maxX", 0);
      var dataContext = dataItem.dataContext;

      if (dataContext) {
        if (maxX - minX < 50) {
          target.set("text", dataContext.id);
        } else {
          target.set("text", dataContext.name);
        }
      }
    }
  }
  return x;
});

// series.labels.template.setAll({
//   text: "{category}: [bold]{sum}[/]",
//   fontSize: 14,
// });

series.nodes.template.set("tooltipText", "[bold]{cat}:[/] {name}");

// When last level node is clicked, zoom to parent
series.nodes.template.events.on("click", function (e) {
  var dataItem = e.target.dataItem;
  if (dataItem) {
    if (!dataItem.get("children")) {
      series.selectDataItem(dataItem.get("parent"));
    }
  }
});

// Set data
// https://www.amcharts.com/docs/v5/charts/hierarchy/#Setting_data
series.data.setAll([data]);

// Select root node
// https://www.amcharts.com/docs/v5/charts/hierarchy/#Pre_selected_branch
series.set("selectedDataItem", series.dataItems[0]);

// Make stuff animate on load
series.appear(1000, 100);

// returns number-string with commas
function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// FEATURE COUNT QUERY

function onlyUnique(value, index, self) {
    return self.indexOf(value) === index;
}

function formatDate(date) {
    let monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    let monthIndex = date.getMonth();
    let year = date.getFullYear();

    return year.toString();
}

// Query the layer view for  count statistics
function queryLayerViewStats(buffer) {
    // MAKE SURE TO CONVERT ANY DATETIME FIELDS TO UTC TIME ZONE VIA THE ARCMAP TOOL 'CONVERT TIME ZONE' IN THE DATA MANAGEMENT TOOLBOX IN ARCTOOLBOX
    let dataFields = ["name", "address", "googleUrl", "date_", "ratingsAverage", "type", "plusCode", "website", "description", "phone", "ratingsTotal", "OBJECTID"];

    // tableData is used for tabulator table
    let tableData = [];

    let y2018 = 0,
        y2019 = 0,
        y2020 = 0,
        y2021 = 0,
        y2022 = 0,
        y2023 = 0,
        y2024 = 0,
        y2025 = 0,
        y2026 = 0,
        y2027 = 0;
    let park = 0;
    let airport = 0;
    let unknown = 0;
    let amusementPark = 0;
    let aquarium = 0;
    let bar = 0;
    let brewery = 0;
    let bridge = 0;
    let busStop = 0;
    let church = 0;
    let coffeeShop = 0;
    let commerical = 0;
    let culturalSpot = 0;
    let garden = 0;
    let gym = 0;
    let museum = 0;
    let other = 0;
    let parking = 0;
    let playground = 0;
    let healthcare = 0;
    let publicBathroom = 0;
    let publicBeach = 0;
    let restaurant = 0;
    let stadium = 0;
    let universityCollegeSchool = 0;
    // let statsToQuery = ['avg'];

    // let statDef = [];
    // // create stats definition array
    // for (let i = 0; i < statsToQuery.length; i++) {
    //     let currentStat = statsToQuery[i];
    //     dataFields.forEach(function (fieldName) {
    //         statDef.push({
    //             onStatisticField: fieldName,
    //             outStatisticFieldName: fieldName + "_" + currentStat.toUpperCase(),
    //             statisticType: currentStat
    //         })
    //     })
    // }
    // query statistics for features only in buffer polygon
    try {
        // query layerview to get total of each month/year date published

        return app.queryLayerView
            .queryFeatures({
                // returns count of features and also populates tabulator table
                geometry: buffer,
                outFields: dataFields,
                returnGeometry: true,
            })
            .then(function (response) {
                for (var i in response.features) {
                    // create array of attribute objects for tabulator table
                    // let stringifiedJSON = JSON.parse(response.features[i].attributes.location)
                    // for(let x in stringifiedJSON) {
                    //     response.features[i].attributes[x] = stringifiedJSON[x]
                    // }
                    tableData.push(response.features[i].attributes);
                    // GETS COUNT OF FEATURES BROKEN OUT BY SPECIFIED ATTRIBUTE NAME FROM DATAFIELDS ARRAY
                    if (response.features[i].attributes.date_) {
                        let published = response.features[i].attributes.date_;
                        let date = new Date(published);
                        let formattedDate = formatDate(date);
                        switch (formattedDate) {
                            case "2018":
                                y2018++;
                                break;
                            case "2019":
                                y2019++;
                                break;
                            case "2020":
                                y2020++;
                                break;
                            case "2021":
                                y2021++;
                                break;
                            case "2022":
                                y2022++;
                                break;
                            case "2023":
                                y2023++;
                                break;
                            case "2024":
                                y2024++;
                                break;
                            case "2025":
                                y2025++;
                                break;
                            case "2026":
                                y2026++;
                                break;
                            case "2027":
                                y2027++;
                                break;
                        }
                    } else {
                        console.log("No value found");
                    }
                    if (response.features[i].attributes.type) {
                        let type = response.features[i].attributes.type;
                        switch (type) {
                            case "Park":
                                park++;
                                break;
                            case "Garden":
                                garden++;
                                break;
                            case "Cafe":
                                restaurant++;
                                break;
                            case "Unknown":
                                unknown++;
                                break;
                            case "Baseball club":
                                stadium++;
                                break;
                            case "Parking lot":
                                parking++;
                                break;
                            case "City park":
                                park++;
                                break;
                            case "Museum":
                                museum++;
                                break;
                            case "Funeral home":
                                commerical++;
                                break;
                            case "Stadium":
                                stadium++;
                                break;
                            case "Truck stop":
                                commerical++;
                                break;
                            case "Shopping mall":
                                commerical++;
                                break;
                            case "Sports bar":
                                bar++;
                                break;
                            case "Chicken wings restaurant":
                                restaurant++;
                                break;
                            case "Home improvement store":
                                commerical++;
                                break;
                            case "Family restaurant":
                                restaurant++;
                                break;
                            case "War memorial":
                                culturalSpot++;
                                break;
                            case "Breakfast restaurant":
                                restaurant++;
                                break;
                            case "Gas station":
                                commerical++;
                                break;
                            case "College":
                                universityCollegeSchool++;
                                break;
                            case "Public university":
                                universityCollegeSchool++;
                                break;
                            case "Soccer field":
                                stadium++;
                                break;
                            case "Supermarket":
                                commerical++;
                                break;
                            case "International airport":
                                airport++;
                                break;
                            case "Railway services":
                                busStop++;
                                break;
                            case "American restaurant":
                                restaurant++;
                                break;
                            case "Fountain":
                                culturalSpot++;
                                break;
                            case "Parking garage":
                                busStop++;
                                break;
                            case "Roller coaster":
                                amusementPark++;
                                break;
                            case "Soft drinks shop":
                                restaurant++;
                                break;
                            case "Amusement park":
                                amusementPark++;
                                break;
                            case "Visitor center":
                                commerical++;
                                break;
                            case "Amusement park ride":
                                amusementPark++;
                                break;
                            case "National park":
                                park++;
                                break;
                            case "Chicken restaurant":
                                restaurant++;
                                break;
                            case "University":
                                universityCollegeSchool++;
                                break;
                            case "Bar & grill":
                                bar++;
                                break;
                            case "Brewpub":
                                brewery++;
                                break;
                            case "Playground":
                                playground++;
                                break;
                            case "Maritime museum":
                                museum++;
                                break;
                            case "History museum":
                                museum++;
                                break;
                            case "Live music venue":
                                culturalSpot++;
                                break;
                            case "Brewery":
                                brewery++;
                                break;
                            case "Mexican restaurant":
                                restaurant++;
                                break;
                            case "Steak house":
                                restaurant++;
                                break;
                            case "Seafood restaurant":
                                restaurant++;
                                break;
                            case "Urgent care center":
                                healthcare++;
                                break;
                            case "Ice cream shop":
                                restaurant++;
                                break;
                            case "Taco restaurant":
                                restaurant++;
                                break;
                            case "Bakery":
                                restaurant++;
                                break;
                            case "Historical landmark":
                                culturalSpot++;
                                break;
                            case "Bridge":
                                bridge++;
                                break;
                            case "Coffee shop":
                                coffeeShop++;
                                break;
                            case "Wine bar":
                                restaurant++;
                                break;
                            case "Water sports equipment rental service":
                                commerical++;
                                break;
                            case "Bar":
                                bar++;
                                break;
                            case "Bagel shop":
                                restaurant++;
                                break;
                            case "Fast food restaurant":
                                restaurant++;
                                break;
                            case "Pizza restaurant":
                                restaurant++;
                                break;
                            case "Restaurant":
                                restaurant++;
                                break;
                            case "Hamburger restaurant":
                                restaurant++;
                                break;
                            case "Brunch restaurant":
                                restaurant++;
                                break;
                            case "Church":
                                church++;
                                break;
                            case "Miniature golf course":
                                amusementPark++;
                                break;
                            case "Aquarium":
                                aquarium++;
                                break;
                            case "Pastry shop":
                                restaurant++;
                                break;
                            case "Hardware store":
                                commerical++;
                                break;
                            case "Sushi restaurant":
                                restaurant++;
                                break;
                            case "Paint store":
                                commerical++;
                                break;
                            case "Department store":
                                commerical++;
                                break;
                            case "Photo shop":
                                commerical++;
                                break;
                            case "Barbecue restaurant":
                                restaurant++;
                                break;
                            case "Thai restaurant":
                                restaurant++;
                                break;
                            case "Gym":
                                gym++;
                                break;
                            case "Chinese restaurant":
                                restaurant++;
                                break;
                            case "High school":
                                universityCollegeSchool++;
                                break;
                            case "Elementary school":
                                universityCollegeSchool++;
                                break;
                            case "Car battery store":
                                commerical++;
                                break;
                            case "Hair salon":
                                commerical++;
                                break;
                            case "Botanical garden":
                                culturalSpot++;
                                break;
                            case "Latin American restaurant":
                                restaurant++;
                                break;
                            case "Oil change service":
                                commerical++;
                                break;
                            case "Dessert shop":
                                restaurant++;
                                break;
                            case "Airport":
                                airport++;
                                break;
                            case "Tourist attraction":
                                culturalSpot++;
                                break;
                            case "Scenic spot":
                                culturalSpot++;
                                break;
                            case "Light rail station":
                                busStop++;
                                break;
                            case "Baseball field":
                                stadium++;
                                break;
                            case "Amusement center":
                                amusementPark++;
                                break;
                            case "Hiking area":
                                culturalSpot++;
                                break;
                            case "Cultural landmark":
                                culturalSpot++;
                                break;
                            case "Sculpture":
                                culturalSpot++;
                                break;
                            case "Theater production":
                                commerical++;
                                break;
                            case "Public bathroom":
                                publicBathroom++;
                                break;
                            case "Bus stop":
                                busStop++;
                                break;
                            case "Public beach":
                                publicBeach++;
                                break;
                            case "Fishing pier":
                                culturalSpot++;
                                break;
                            case "Business center":
                                commerical++;
                                break;
                            default:
                                other++;
                                break;
                        }
                    } else {
                        console.log("No value found");
                    }
                }

                totalSelectedFeatures = response.features.length;
                let updatedDataCount = [y2018, y2019, y2020, y2021, y2022, y2023, y2024, y2025, y2026, y2027];
                let updatedDataType = [airport, amusementPark, aquarium, bar, brewery, bridge, busStop, church, coffeeShop, commerical, culturalSpot, garden, gym, healthcare, museum, park, parking, playground, publicBathroom, publicBeach, restaurant, stadium, universityCollegeSchool, unknown, other];
                return {
                    updatedDataCount: updatedDataCount,
                    updatedDataType: updatedDataType,
                    // totalWells_count: totalSelectedFeatures,
                    tableData: tableData,
                    titleCount: "Total: " + totalSelectedFeatures.toString() + " Features",
                    titleType: "Selected Features by Type",
                };
            });
    } catch (error) {
        console.log("Error Message - Count Chart: ", error.message);
    }
}

function updateCharts(response, canvasel1, canvasel2) {
    // feature count and table
    let updatedDataCount = response.updatedDataCount;
    let updatedDataType = response.updatedDataType;
    let titleCount = response.titleCount;
    let titleType = response.titleType;
    let tableData;
    // converts JSON date to formatted date for tabulator table
    for (var dict in response.tableData) {
        let formattedPublishedDate = new Date(response.tableData[dict]["date"]);
        response.tableData[dict]["date"] = (formattedPublishedDate.getMonth() + 1).toString() + "/" + formattedPublishedDate.getDate().toString() + "/" + formattedPublishedDate.getFullYear().toString();
    }
    tableData = response.tableData;

    // make count chart
    if (!app.chartCount) {
        // get the canvas element and use it to render the chart
        let canvasel_count = document.getElementById(canvasel1);
        app.chartCount = new Chart(canvasel_count.getContext("2d"), {
            type: "line",
            data: {
                labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026", "2027"],
                datasets: [
                    {
                        label: "My Travel Locations",
                        datalabels: {
                            color: "black",
                            align: "end",
                            clamp: true,
                            font: {
                                size: 10,
                                family: "'Quicksand', 'Arial', sans-serif",
                            },
                        },
                        borderColor: ["rgb(255, 36, 36)"],
                        borderWidth: 3,
                        pointStyle: "rectRot",
                        pointRadius: 5,
                        pointBorderColor: "rgb(0, 0, 0)",
                        pointBorderWidth: 2,
                        data: updatedDataCount,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                    position: "bottom",
                    labels: {
                        fontColor: "rgb(23, 43, 94)",
                        fontFamily: "'Quicksand', 'Arial', sans-serif",
                    },
                    onHover: function (e) {
                        e.target.style.cursor = "pointer";
                    },
                },
                title: {
                    display: true,
                    text: titleCount,

                    fontColor: "rgb(0, 138, 80)",
                    fontFamily: "'Quicksand', 'Arial', sans-serif",
                },
                animation: {
                    easing: "easeOutBounce",
                    duration: 1250,
                    onComplete: function () {
                        app.chartCount.options.animation.easing = "easeOutCubic";
                        app.chartCount.options.animation.duration = 1000;
                        app.queryingIndicatorContainer.classList.add("noVisibility");
                    },
                },
                tooltips: {
                    callbacks: {
                        // This formats the label to display both number of features and percentage of total features
                        label: (tooltipItem, data) => {
                            // 'label' is line with colorded box legend
                            let dataIndex = tooltipItem.index;
                            let value = data.datasets[0].data[dataIndex];
                            return [value + " Features"];
                        },
                        afterLabel: (tooltipItem, data) => {
                            // this displays percentage of total text after 'label' line
                            //get the concerned dataset
                            let dataset = data.datasets[tooltipItem.datasetIndex];
                            //calculate the total of this data set
                            let total = dataset.data.reduce((previousValue, currentValue) => previousValue + currentValue);
                            //get the current items value
                            let currentValue = dataset.data[tooltipItem.index];
                            //calculate the precentage based on the total and current item, also this does a rough rounding to give a whole number
                            let percentage = Math.round((currentValue / total) * 100);

                            return percentage + "% Of Total Selected Features";
                        },
                        title: (tooltipItem, data) => {
                            let dataIndex = tooltipItem[0].index;
                            let label = data.labels[dataIndex];
                            return label;
                        },
                    },
                },
                scales: {
                    xAxes: [
                        {
                            display: true,
                            ticks: {
                                major: {
                                    enabled: true,
                                },
                            },
                        },
                    ],
                    yAxes: [
                        {
                            id: "y",
                            display: true,
                        },
                    ],
                },
            },
        });
    } else {
        app.chartCount.options.title.text = titleCount;
        app.chartCount.data.datasets[0].data = updatedDataCount;
        app.chartCount.update();
    }

    // make type chart
    if (!app.chartType) {
        // get the canvas element and use it to render the chart
        let canvasel_type = document.getElementById(canvasel2);
        app.chartType = new Chart(canvasel_type.getContext("2d"), {
            type: "pie",
            data: {
                labels: ["Airport", "Amusement Park", "Aquarium", "Bar", "Brewery", "Bridge", "Bus stop/Light rail station", "Church", "Coffee shop", "Commerical", "Cultural Spot", "Garden", "Gym", "Healthcare", "Museum", "Park", "Parking", "Playground", "Public Bathroom", "Public Beach", "Restaurant", "Stadium", "School/University/College", "Unknown", "Other"],
                datasets: [
                    {
                        label: "My Travel Locations",
                        datalabels: {
                            color: "black",
                            align: "end",
                            clamp: true,
                            font: {
                                size: 10,
                                family: "'Quicksand', 'Arial', sans-serif",
                            },
                        },
                        borderColor: ["rgb(255, 36, 36)"],
                        backgroundColor: ["rgb(231, 76, 60)", "rgb(46, 204, 113)", "rgb(52, 152, 219)", "rgb(155, 89, 182)", "rgb(241, 196, 15)", "rgb(230, 126, 34)", "rgb(26, 188, 156)", "rgb(52, 73, 94)", "rgb(149, 165, 166)", "rgb(192, 57, 43)", "rgb(39, 174, 96)", "rgb(41, 128, 185)", "rgb(142, 68, 173)", "rgb(243, 156, 18)", "rgb(211, 84, 0)", "rgb(22, 160, 133)", "rgb(44, 62, 80)", "rgb(255, 99, 71)", "rgb(220, 20, 60)", "rgb(154, 205, 50)", "rgb(64, 224, 208)", "rgb(30, 144, 255)", "rgb(255, 105, 180)", "rgb(139, 69, 19)", "rgb(112, 128, 144)"],
                        borderWidth: 3,
                        pointStyle: "rectRot",
                        pointRadius: 5,
                        pointBorderColor: "rgb(0, 0, 0)",
                        pointBorderWidth: 2,
                        data: updatedDataType,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                    position: "bottom",
                    labels: {
                        fontColor: "rgb(23, 43, 94)",
                        fontFamily: "'Quicksand', 'Arial', sans-serif",
                    },
                    onHover: function (e) {
                        e.target.style.cursor = "pointer";
                    },
                },
                title: {
                    display: true,
                    text: titleType,

                    fontColor: "rgb(0, 138, 80)",
                    fontFamily: "'Quicksand', 'Arial', sans-serif",
                },
                animation: {
                    easing: "easeOutBounce",
                    duration: 1250,
                    onComplete: function () {
                        app.chartType.options.animation.easing = "easeOutCubic";
                        app.chartType.options.animation.duration = 1000;
                        app.queryingIndicatorContainer.classList.add("noVisibility");
                    },
                },
                // tooltips: {
                //     callbacks: {
                //         // This formats the label to display both number of features and percentage of total features
                //         label: (tooltipItem, data) => {
                //             // 'label' is line with colorded box legend
                //             let dataIndex = tooltipItem.index;
                //             let value = data.datasets[0].data[dataIndex];
                //             return [value + ' Features'];
                //         },
                //         afterLabel: (tooltipItem, data) => {
                //             // this displays percentage of total text after 'label' line
                //             //get the concerned dataset
                //             let dataset = data.datasets[tooltipItem.datasetIndex];
                //             //calculate the total of this data set
                //             let total = dataset.data.reduce((previousValue, currentValue) => previousValue + currentValue);
                //             //get the current items value
                //             let currentValue = dataset.data[tooltipItem.index];
                //             //calculate the precentage based on the total and current item, also this does a rough rounding to give a whole number
                //             let percentage = Math.round(((currentValue / total) * 100));

                //             return percentage + "% Of Total Selected Features";
                //         },
                //         title: (tooltipItem, data) => {
                //             let dataIndex = tooltipItem[0].index;
                //             let label = data.labels[dataIndex];
                //             return label;
                //         }
                //     }

                // },
                scales: {
                    xAxes: [
                        {
                            display: false,
                            ticks: {
                                major: {
                                    enabled: true,
                                },
                            },
                        },
                    ],
                    yAxes: [
                        {
                            id: "y",
                            display: false,
                        },
                    ],
                },
            },
        });
    } else {
        app.chartType.options.title.text = titleType;
        app.chartType.data.datasets[0].data = updatedDataType;
        app.chartType.update();
    }

    //Trigger setFilter function with correct parameters
    function updateFilter() {
        let filter = $("#filter-field").val();
        app.statsTable.setFilter(filter, $("#filter-type").val(), $("#filter-value").val());
    }

    // returns an HTML element to put zoom icon in table cell
    var zoomIcon = () => '<span class="esri-icon esri-icon-zoom-in-magnifying-glass" aria-hidden="true" title="Zoom To Feature"></span>';

    // update group results by method on change
    function setGroupResultsBy(evt) {
        let filter = evt.currentTarget.value;
        app.statsTable.setGroupBy(filter);
    }

    //Update filters on value change
    $("#filter-field, #filter-type").change(updateFilter);
    $("#filter-value").keyup(updateFilter);
    $("#groupByFilter").change(setGroupResultsBy);

    //Clear filters on "Clear Filters" button click
    $("#filterClear").click(function () {
        $("#filter-field").val("");
        $("#filter-type").val("like");
        $("#filter-value").val("");
        $("#groupByFilter").val("");

        app.statsTable.clearFilter();
    });

    //define attribute table
    app.statsTable = new Tabulator("#jhkTable", {
        data: tableData,
        height: 450,
        layout: "fitDataFill",
        selectable: 1,
        placeholder: "No Features Available In Specified Area",
        pagination: "local",
        paginationSize: 20,
        groupBy: "",
        groupClosedShowCalcs: true,
        columnCalcs: "both",
        downloadConfig: {
            columnGroups: true,
            rowGroups: true, //include row groups in download
            columnCalcs: true, //include column calculation rows in download
        },
        paginationSizeSelector: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
        rowClick: function (e, row) {
            // WHEN ROW IS CLICKED, ZOOM TO SELECTED FEATURE AND DISPLAY POPUP
            app.activeView.whenLayerView(app.queryLayer).then(function (layerView) {
                let query = app.queryLayer.createQuery();
                query.where = "OBJECTID = " + "'" + row._row.data.OBJECTID + "'";
                query.outSpatialReference = app.activeView.spatialReference;
                query.returnGeometry = true;

                app.queryLayer.queryFeatures(query).then(function (results) {
                    try {
                        let selectedFeature = results.features[0];

                        app.activeView.goTo({
                            target: selectedFeature.geometry,
                            zoom: 20,
                        });

                        // app.activeView.popup.open({
                        //     location: selectedFeature.geometry,
                        //     features: results.features
                        // });
                    } catch (error) {
                        console.log("There was an error: ", error.message);
                    }
                });
            });
        },
        rowMouseOver: function (e, row) {
            // highlight selected feature when row is hovered
            app.activeView.whenLayerView(app.queryLayer).then(function (layerView) {
                let query = app.queryLayer.createQuery();
                query.where = "OBJECTID = " + "'" + row._row.data.OBJECTID + "'";
                query.outSpatialReference = app.activeView.spatialReference;
                query.returnGeometry = true;

                layerView.queryFeatures(query).then(function (results) {
                    try {
                        let graphic = results.features[0];
                        app.activeView.graphics.removeAll();
                        app.selectedTableFeature.geometry = graphic.geometry;
                        app.activeView.graphics.add(app.selectedTableFeature);
                    } catch (error) {
                        console.log("There was an error: ", error.message);
                    }
                });
            });
        },
        rowMouseLeave: function (e, row) {
            // remove highlight box graphic when user stops hovering over table row
            app.activeView.graphics.removeAll();
        },
        initialSort: [
            {
                column: "name",
                dir: "asc",
            }, //sort by this first
            // { column: "SAMPLETYPE", dir: "asc" }, //then sort by this second
        ],

        columns: [
            {
                // row of zoom icons to allow user to zoom to selected feature. does not download to exported spreadsheet
                title: "Zoom",
                align: "center",
                formatter: zoomIcon,
                headerSort: false,
                download: false,
                frozen: true,
            },
            {
                title: "Name",
                field: "name",
                sorter: "string",
                frozen: true,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Address",
                field: "address",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Type",
                field: "type",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Description",
                field: "description",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Website URL",
                field: "website",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Phone Number",
                field: "phone",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Google Map",
                field: "googleUrl",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Date Added",
                field: "date_",
                sorter: "date",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Plus Code",
                field: "plusCode",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },

            {
                title: "Ratings Average",
                field: "ratingsAverage",
                sorter: "number",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
            {
                title: "Total Ratings",
                field: "ratingsTotal",
                sorter: "string",
                frozen: false,
                // topCalc: "count",
                // editor: "input",
                headerFilter: true,
                headerFilterPlaceholder: "Filter Column",
            },
        ],
    });

    //trigger download of data.xlsx/csv file
    var xlsxButton = document.getElementById("downloadXlsx");
    var csvButton = document.getElementById("downloadCsv");

    // var pdfButton = document.getElementById('download-pdf');
    xlsxButton.onclick = function () {
        app.statsTable.download("xlsx", "data.xlsx", {
            sheetName: "My Data",
        });
    };
    csvButton.onclick = function () {
        app.statsTable.download("csv", "data.csv");
    };
}

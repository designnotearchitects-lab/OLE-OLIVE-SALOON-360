var APP_DATA = {
  "scenes": [
    {
      "id": "0-lobby--reception",
      "name": "LOBBY & RECEPTION",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.030911731171343604,
        "pitch": 0.016660213809242208,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -1.2342697550335693,
          "pitch": 0.2801058085775505,
          "rotation": 6.283185307179586,
          "target": "1-haircutting-station"
        },
        {
          "yaw": -2.277035685437312,
          "pitch": 0.20124893492699059,
          "rotation": 0,
          "target": "2-haircutting-station-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-haircutting-station",
      "name": "Haircutting station",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.442739182958225,
          "pitch": -0.0468202581200714,
          "rotation": 0,
          "target": "2-haircutting-station-2"
        },
        {
          "yaw": 3.032631391177011,
          "pitch": -0.076854266452127,
          "rotation": 0,
          "target": "3-hairwashpedicure"
        },
        {
          "yaw": 2.122626912213309,
          "pitch": -0.04195941984454166,
          "rotation": 0,
          "target": "4-bridal-makeup"
        },
        {
          "yaw": 2.4751250972949386,
          "pitch": -0.05904811175073199,
          "rotation": 0,
          "target": "5-spa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-haircutting-station-2",
      "name": "Haircutting station 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.6238965707239483,
          "pitch": -0.022794503651022424,
          "rotation": 0,
          "target": "0-lobby--reception"
        },
        {
          "yaw": -2.423973606061791,
          "pitch": -0.024462334781185646,
          "rotation": 0,
          "target": "3-hairwashpedicure"
        },
        {
          "yaw": 3.004221222765069,
          "pitch": -0.05615297627620208,
          "rotation": 0,
          "target": "4-bridal-makeup"
        },
        {
          "yaw": -2.8752518613496925,
          "pitch": -0.02831456765568774,
          "rotation": 0,
          "target": "5-spa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-hairwashpedicure",
      "name": "Hairwash/Pedicure",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5327260730533467,
          "pitch": -0.08110277907435837,
          "rotation": 0,
          "target": "4-bridal-makeup"
        },
        {
          "yaw": 0.10940966069115632,
          "pitch": -0.015489179777631534,
          "rotation": 0,
          "target": "5-spa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bridal-makeup",
      "name": "BRIDAL MAKEUP",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.2465850276599841,
          "pitch": 0.1736643830916904,
          "rotation": 0,
          "target": "3-hairwashpedicure"
        },
        {
          "yaw": 0.7537977797163364,
          "pitch": 0.06932198918338628,
          "rotation": 0,
          "target": "5-spa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-spa",
      "name": "SPA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7724377443804187,
          "pitch": 0.2619400501739886,
          "rotation": 0,
          "target": "3-hairwashpedicure"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "OLE OLIVE SALOON",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};

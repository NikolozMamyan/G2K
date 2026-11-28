(() => {
  const root = document.querySelector('[data-fleet-map]');
  if (!root) return;
  const graph = {"n":{"B":[790,235],"EXN":[650,-30],"a1":[668,120],"a2":[630,290],"a3":[585,420],"a4":[560,560],"a5":[575,700],"a6":[610,820],"EXS":[630,930],"b1":[880,150],"EXNE":[985,-30],"c":[470,330],"h":[290,290],"EXWN":[-30,240],"g":[625,488],"k":[400,560],"EXW":[-30,592],"bm":[800,330],"o":[1050,395],"r1":[1080,290],"r2":[1235,240],"esp":[1100,560],"p":[1330,590],"EXE":[1630,600],"nd":[930,712],"m":[1110,772],"EXS2":[930,930],"i_n":[840.0,427.0],"i_ne":[954.7,460.3],"i_e":[980.0,505.0],"i_se":[950.3,553.0],"i_s":[840.0,583.0],"i_sw":[729.7,553.0],"i_w":[700.0,505.0],"i_nw":[729.7,457.0]},"e":[["EXN","a1",1,[[650,-30],[650.1,-28.8],[650.2,-26.5],[650.5,-23.0],[650.8,-18.3],[651.2,-12.4],[651.6,-5.4],[652.2,2.8],[652.8,12.2],[653.6,21.6],[654.4,30.9],[655.4,40.3],[656.6,49.7],[657.8,59.1],[659.2,68.4],[660.7,77.8],[662.3,87.2],[663.7,95.4],[665.0,102.4],[666.0,108.3],[666.8,113.0],[667.4,116.5],[667.8,118.8],[668,120]]],["a1","a2",1,[[668,120],[667.8,121.3],[667.4,124.0],[666.8,128.0],[666.0,133.3],[665.0,139.9],[663.7,147.9],[662.3,157.2],[660.7,167.8],[658.9,178.4],[656.9,189.1],[654.7,199.7],[652.3,210.3],[649.8,220.9],[647.0,231.6],[644.1,242.2],[640.9,252.8],[638.2,262.1],[635.9,270.1],[633.9,276.7],[632.3,282.0],[631.2,286.0],[630.4,288.7],[630,290]]],["a2","a3",1,[[630,290],[629.7,291.0],[629.2,293.0],[628.3,296.1],[627.2,300.2],[625.8,305.2],[624.1,311.3],[622.1,318.4],[619.9,326.6],[617.5,334.7],[615.0,342.8],[612.3,350.9],[609.5,359.1],[606.5,367.2],[603.4,375.3],[600.2,383.4],[596.8,391.6],[593.9,398.7],[591.3,404.8],[589.2,409.8],[587.5,413.9],[586.3,417.0],[585.4,419.0],[585,420]]],["a3","a4",1,[[585,420],[584.7,421.1],[584.1,423.3],[583.2,426.6],[582.0,430.9],[580.5,436.4],[578.8,443.0],[576.7,450.6],[574.3,459.4],[572.1,468.1],[570.2,476.9],[568.4,485.6],[566.8,494.4],[565.5,503.1],[564.3,511.9],[563.4,520.6],[562.6,529.4],[562.0,537.0],[561.4,543.6],[560.9,549.1],[560.6,553.4],[560.3,556.7],[560.1,558.9],[560,560]]],["a4","a5",1,[[560,560],[560.0,561.1],[560.0,563.3],[560.0,566.6],[560.0,570.9],[560.0,576.4],[560.0,583.0],[560.0,590.6],[560.0,599.4],[560.2,608.1],[560.7,616.9],[561.4,625.6],[562.3,634.4],[563.5,643.1],[564.9,651.9],[566.6,660.6],[568.4,669.4],[570.1,677.0],[571.5,683.6],[572.7,689.1],[573.6,693.4],[574.3,696.7],[574.8,698.9],[575,700]]],["a5","a6",1,[[575,700],[575.2,701.0],[575.5,702.9],[576.0,705.8],[576.7,709.7],[577.6,714.5],[578.6,720.3],[579.8,727.1],[581.2,734.9],[582.8,742.6],[584.5,750.2],[586.5,757.8],[588.7,765.2],[591.1,772.7],[593.7,780.1],[596.5,787.4],[599.5,794.6],[602.1,801.0],[604.4,806.4],[606.2,810.9],[607.8,814.6],[608.9,817.3],[609.6,819.1],[610,820]]],["a6","EXS",1,[[610,820],[610.2,820.9],[610.6,822.6],[611.1,825.2],[611.9,828.6],[612.8,832.9],[613.9,838.0],[615.2,844.1],[616.8,850.9],[618.2,857.8],[619.6,864.7],[620.9,871.6],[622.1,878.4],[623.3,885.3],[624.4,892.2],[625.5,899.1],[626.5,905.9],[627.4,912.0],[628.1,917.1],[628.8,921.4],[629.2,924.8],[629.6,927.4],[629.9,929.1],[630,930]]],["B","a2",0,[[790,235],[788.6,235.3],[785.8,235.8],[781.6,236.6],[775.9,237.7],[768.9,239.0],[760.5,240.6],[750.6,242.4],[739.4,244.6],[728.4,247.0],[717.8,249.8],[707.5,252.9],[697.5,256.3],[687.8,260.1],[678.4,264.2],[669.4,268.6],[660.6,273.4],[653.0,277.5],[646.4,281.1],[640.9,284.1],[636.6,286.4],[633.3,288.2],[631.1,289.4],[630,290]]],["B","b1",0,[[790,235],[790.9,234.2],[792.6,232.7],[795.2,230.3],[798.6,227.2],[802.9,223.3],[808.0,218.6],[814.1,213.1],[820.9,206.9],[827.5,200.9],[833.8,195.1],[839.7,189.5],[845.3,184.2],[850.6,179.1],[855.6,174.3],[860.3,169.7],[864.7,165.3],[868.5,161.5],[871.8,158.2],[874.5,155.5],[876.7,153.3],[878.4,151.6],[879.5,150.5],[880,150]]],["b1","EXNE",0,[[880,150],[880.9,148.8],[882.6,146.2],[885.2,142.5],[888.6,137.5],[892.9,131.2],[898.0,123.8],[904.1,115.0],[910.9,105.0],[917.7,94.7],[924.5,84.1],[931.1,73.1],[937.7,61.9],[944.1,50.3],[950.5,38.4],[956.9,26.2],[963.1,13.8],[968.6,2.8],[973.3,-6.6],[977.2,-14.4],[980.3,-20.6],[982.7,-25.3],[984.2,-28.4],[985,-30]]],["B","bm",0,[[790,235],[790.1,235.8],[790.4,237.3],[790.8,239.7],[791.2,242.8],[791.9,246.7],[792.6,251.4],[793.5,256.9],[794.5,263.1],[795.4,269.3],[796.2,275.4],[796.9,281.4],[797.6,287.3],[798.1,293.2],[798.5,299.0],[798.9,304.7],[799.1,310.3],[799.3,315.2],[799.5,319.5],[799.7,323.0],[799.8,325.8],[799.9,327.9],[800.0,329.3],[800,330]]],["bm","i_n",0,[[800,330],[800.3,330.9],[800.8,332.6],[801.7,335.2],[802.8,338.6],[804.2,342.9],[805.9,348.0],[807.9,354.1],[810.1,360.9],[812.4,367.6],[814.8,374.1],[817.2,380.3],[819.8,386.4],[822.3,392.3],[824.9,397.9],[827.6,403.4],[830.4,408.6],[832.8,413.2],[834.8,417.2],[836.6,420.4],[837.9,423.1],[839.0,425.0],[839.7,426.3],[840.0,427.0]]],["b1","r1",0,[[880,150],[881.7,151.0],[885.2,152.9],[890.3,155.8],[897.2,159.7],[905.8,164.5],[916.1,170.3],[928.1,177.1],[941.9,184.9],[955.3,192.9],[968.4,201.1],[981.2,209.6],[993.8,218.4],[1005.9,227.4],[1017.8,236.6],[1029.4,246.1],[1040.6,255.9],[1050.5,264.4],[1058.9,271.7],[1065.9,277.8],[1071.6,282.7],[1075.8,286.3],[1078.6,288.8],[1080,290]]],["r1","r2",0,[[1080,290],[1081.1,289.4],[1083.3,288.2],[1086.6,286.4],[1090.9,284.1],[1096.4,281.1],[1103.0,277.5],[1110.6,273.4],[1119.4,268.6],[1128.4,264.3],[1137.6,260.3],[1147.0,256.8],[1156.7,253.7],[1166.6,251.0],[1176.8,248.7],[1187.2,246.8],[1197.8,245.2],[1207.1,243.9],[1215.1,242.8],[1221.7,241.9],[1227.0,241.1],[1231.0,240.6],[1233.7,240.2],[1235,240]]],["r1","o",0,[[1080,290],[1079.7,290.9],[1079.2,292.6],[1078.3,295.2],[1077.2,298.6],[1075.8,302.9],[1074.1,308.0],[1072.1,314.1],[1069.9,320.9],[1067.7,327.7],[1065.7,334.5],[1063.7,341.1],[1061.8,347.7],[1060.0,354.1],[1058.3,360.5],[1056.8,366.9],[1055.2,373.1],[1053.9,378.6],[1052.8,383.3],[1051.9,387.2],[1051.1,390.3],[1050.6,392.7],[1050.2,394.2],[1050,395]]],["o","i_ne",0,[[1050,395],[1049.2,395.5],[1047.7,396.5],[1045.3,398.1],[1042.2,400.2],[1038.3,402.7],[1033.6,405.8],[1028.1,409.4],[1021.9,413.6],[1015.7,417.7],[1009.6,421.8],[1003.6,425.9],[997.6,429.9],[991.7,434.0],[985.9,438.1],[980.2,442.1],[974.5,446.1],[969.6,449.7],[965.3,452.7],[961.8,455.2],[958.9,457.2],[956.8,458.7],[955.4,459.8],[954.7,460.3]]],["r2","p",0,[[1235,240],[1236.5,241.4],[1239.5,244.2],[1243.9,248.4],[1249.8,254.1],[1257.3,261.1],[1266.2,269.5],[1276.6,279.4],[1288.4,290.6],[1299.7,302.4],[1310.3,314.8],[1320.3,327.7],[1329.7,341.1],[1338.4,355.1],[1346.6,369.6],[1354.1,384.7],[1360.9,400.3],[1366.1,416.1],[1369.5,432.0],[1371.2,448.1],[1371.2,464.4],[1369.5,480.8],[1366.1,497.3],[1360.9,514.1],[1354.1,530.9],[1348.0,545.7],[1342.9,558.4],[1338.6,568.9],[1335.2,577.3],[1332.6,583.7],[1330.9,587.9],[1330,590]]],["a2","c",0,[[630,290],[628.8,290.2],[626.2,290.6],[622.5,291.1],[617.5,291.9],[611.2,292.8],[603.8,293.9],[595.0,295.2],[585.0,296.8],[575.0,298.5],[565.0,300.5],[555.0,302.8],[545.0,305.2],[535.0,308.0],[525.0,311.0],[515.0,314.2],[505.0,317.8],[496.2,320.8],[488.8,323.4],[482.5,325.6],[477.5,327.4],[473.8,328.7],[471.2,329.6],[470,330]]],["c","h",0,[[470,330],[468.6,329.5],[465.8,328.5],[461.6,327.0],[455.9,325.0],[448.9,322.5],[440.5,319.5],[430.6,316.0],[419.4,312.0],[408.1,308.4],[396.9,305.1],[385.6,302.2],[374.4,299.8],[363.1,297.6],[351.9,295.9],[340.6,294.5],[329.4,293.5],[319.5,292.6],[311.1,291.9],[304.1,291.2],[298.4,290.8],[294.2,290.4],[291.4,290.1],[290,290]]],["h","EXWN",0,[[290,290],[287.7,289.6],[283.0,288.7],[275.9,287.4],[266.6,285.6],[254.8,283.4],[240.8,280.8],[224.4,277.8],[205.6,274.2],[186.6,270.8],[167.2,267.5],[147.5,264.3],[127.5,261.2],[107.2,258.2],[86.6,255.2],[65.6,252.4],[44.4,249.6],[25.8,247.2],[9.8,245.2],[-3.4,243.4],[-14.1,242.1],[-22.0,241.0],[-27.3,240.3],[-30,240]]],["c","g",0,[[470,330],[471.2,331.2],[473.5,333.8],[477.0,337.5],[481.7,342.5],[487.6,348.8],[494.6,356.2],[502.8,365.0],[512.2,375.0],[521.6,385.0],[531.2,394.9],[540.8,404.8],[550.5,414.7],[560.2,424.5],[570.1,434.3],[580.0,444.1],[590.0,453.9],[598.8,462.4],[606.2,469.7],[612.5,475.8],[617.5,480.7],[621.2,484.3],[623.8,486.8],[625,488]]],["g","a3",0,[[625,488],[624.7,487.4],[624.1,486.2],[623.1,484.4],[621.9,482.1],[620.3,479.1],[618.4,475.5],[616.2,471.4],[613.8,466.6],[611.2,462.0],[608.8,457.5],[606.2,453.1],[603.8,448.9],[601.2,444.8],[598.8,440.8],[596.2,436.9],[593.8,433.1],[591.6,429.8],[589.7,427.0],[588.1,424.7],[586.9,422.8],[585.9,421.4],[585.3,420.5],[585,420]]],["g","a4",0,[[625,488],[624.5,488.6],[623.4,489.7],[621.7,491.5],[619.5,493.8],[616.8,496.7],[613.5,500.1],[609.7,504.2],[605.3,508.8],[601.0,513.4],[596.8,518.0],[592.7,522.5],[588.6,527.0],[584.6,531.5],[580.7,535.9],[576.9,540.3],[573.1,544.7],[569.8,548.5],[567.0,551.8],[564.7,554.5],[562.8,556.7],[561.4,558.4],[560.5,559.5],[560,560]]],["g","i_w",0,[[625,488],[625.5,488.2],[626.6,488.5],[628.3,488.9],[630.5,489.6],[633.2,490.3],[636.5,491.3],[640.3,492.4],[644.7,493.6],[649.1,494.8],[653.7,496.0],[658.3,497.1],[663.0,498.2],[667.7,499.2],[672.6,500.1],[677.5,501.1],[682.5,501.9],[686.9,502.7],[690.6,503.4],[693.8,503.9],[696.2,504.3],[698.1,504.7],[699.4,504.9],[700.0,505.0]]],["k","a4",0,[[400,560],[401.2,560.1],[403.8,560.3],[407.5,560.6],[412.5,560.9],[418.8,561.4],[426.2,562.0],[435.0,562.6],[445.0,563.4],[455.0,563.9],[465.0,564.3],[475.0,564.5],[485.0,564.5],[495.0,564.3],[505.0,563.9],[515.0,563.4],[525.0,562.6],[533.8,562.0],[541.2,561.4],[547.5,560.9],[552.5,560.6],[556.2,560.3],[558.8,560.1],[560,560]]],["k","EXW",0,[[400,560],[396.6,560.3],[389.7,560.8],[379.4,561.7],[365.6,562.8],[348.4,564.2],[327.8,565.9],[303.8,567.9],[276.2,570.1],[248.9,572.3],[221.7,574.4],[194.7,576.5],[167.8,578.5],[141.1,580.4],[114.5,582.3],[88.1,584.1],[61.9,585.9],[38.9,587.4],[19.2,588.7],[2.8,589.8],[-10.3,590.7],[-20.2,591.3],[-26.7,591.8],[-30,592]]],["i_e","esp",0,[[980.0,505.0],[980.9,505.3],[982.8,506.0],[985.6,507.1],[989.4,508.4],[994.1,510.2],[999.7,512.2],[1006.2,514.6],[1013.8,517.4],[1021.2,520.3],[1028.8,523.4],[1036.2,526.7],[1043.8,530.1],[1051.2,533.7],[1058.8,537.5],[1066.2,541.4],[1073.8,545.6],[1080.3,549.2],[1085.9,552.3],[1090.6,554.8],[1094.4,556.9],[1097.2,558.5],[1099.1,559.5],[1100,560]]],["esp","p",0,[[1100,560],[1101.9,560.3],[1105.6,561.0],[1111.2,562.1],[1118.8,563.4],[1128.1,565.2],[1139.4,567.2],[1152.5,569.6],[1167.5,572.4],[1182.3,574.9],[1197.0,577.2],[1211.6,579.3],[1225.9,581.2],[1240.2,582.8],[1254.2,584.3],[1268.1,585.5],[1281.9,586.5],[1293.9,587.4],[1304.2,588.1],[1312.8,588.8],[1319.7,589.2],[1324.8,589.6],[1328.3,589.9],[1330,590]]],["p","EXE",0,[[1330,590],[1332.2,590.1],[1336.6,590.3],[1343.1,590.6],[1351.9,590.9],[1362.8,591.4],[1375.9,592.0],[1391.2,592.6],[1408.8,593.4],[1425.2,594.1],[1440.5,594.7],[1454.7,595.2],[1467.8,595.8],[1479.8,596.2],[1490.8,596.6],[1500.6,596.9],[1509.4,597.1],[1518.4,597.4],[1527.8,597.6],[1537.5,597.9],[1547.5,598.1],[1557.8,598.4],[1568.4,598.6],[1579.4,598.9],[1590.6,599.1],[1600.5,599.3],[1608.9,599.5],[1615.9,599.7],[1621.6,599.8],[1625.8,599.9],[1628.6,600.0],[1630,600]]],["i_se","nd",0,[[950.3,553.0],[950.2,554.4],[950.1,557.1],[949.8,561.2],[949.5,566.6],[949.1,573.4],[948.6,581.6],[948.0,591.1],[947.3,601.9],[946.5,612.6],[945.5,623.0],[944.4,633.2],[943.2,643.1],[941.7,652.8],[940.2,662.3],[938.4,671.5],[936.6,680.5],[934.9,688.4],[933.5,695.1],[932.3,700.8],[931.4,705.2],[930.7,708.6],[930.2,710.9],[930,712]]],["nd","m",0,[[930,712],[931.4,712.6],[934.2,713.9],[938.4,715.8],[944.1,718.2],[951.1,721.4],[959.5,725.1],[969.4,729.5],[980.6,734.5],[991.9,739.2],[1003.1,743.6],[1014.4,747.6],[1025.6,751.4],[1036.9,754.8],[1048.1,757.9],[1059.4,760.8],[1070.6,763.2],[1080.5,765.4],[1088.9,767.3],[1095.9,768.9],[1101.6,770.1],[1105.8,771.1],[1108.6,771.7],[1110,772]]],["m","p",0,[[1110,772],[1111.4,770.1],[1114.2,766.3],[1118.4,760.6],[1124.1,752.9],[1131.1,743.4],[1139.5,732.0],[1149.4,718.6],[1160.6,703.4],[1172.5,689.1],[1185.0,675.8],[1198.1,663.4],[1211.9,652.1],[1226.2,641.7],[1241.2,632.2],[1256.9,623.8],[1273.1,616.2],[1287.3,609.7],[1299.5,604.1],[1309.7,599.4],[1317.8,595.6],[1323.9,592.8],[1328.0,590.9],[1330,590]]],["nd","EXS2",0,[[930,712],[929.9,713.8],[929.8,717.5],[929.5,723.1],[929.2,730.4],[928.8,739.7],[928.4,750.7],[927.8,763.6],[927.2,778.4],[926.7,792.8],[926.4,807.0],[926.2,820.9],[926.2,834.6],[926.4,847.9],[926.7,861.0],[927.2,873.8],[927.8,886.2],[928.4,897.2],[928.8,906.6],[929.2,914.4],[929.5,920.6],[929.8,925.3],[929.9,928.4],[930,930]]],["a5","nd",0,[[575,700],[577.9,700.3],[583.7,701.0],[592.3,702.1],[603.9,703.4],[618.4,705.2],[635.7,707.2],[655.9,709.6],[679.1,712.4],[702.0,714.6],[724.6,716.4],[747.0,717.6],[769.2,718.4],[791.2,718.6],[812.9,718.4],[834.4,717.6],[855.6,716.4],[874.2,715.3],[890.2,714.3],[903.4,713.6],[914.1,712.9],[922.0,712.5],[927.3,712.2],[930,712]]],["i_s","a5",0,[[840.0,583.0],[838.8,583.9],[836.2,585.7],[832.5,588.3],[827.5,591.9],[821.2,596.4],[813.8,601.7],[805.0,607.9],[795.0,615.1],[783.4,622.2],[770.1,629.5],[755.2,636.7],[738.6,644.0],[720.4,651.4],[700.5,658.8],[679.1,666.2],[655.9,673.8],[635.7,680.3],[618.4,685.9],[603.9,690.6],[592.3,694.4],[583.7,697.2],[577.9,699.1],[575,700]]],["i_n","i_ne",0,[[840.0,427.0],[856.8,427.6],[873.3,429.2],[889.3,432.0],[904.6,435.8],[919.0,440.6],[932.3,446.4],[944.2,452.9],[954.7,460.3]]],["i_ne","i_e",0,[[954.7,460.3],[960.5,465.3],[965.6,470.5],[969.9,475.9],[973.5,481.5],[976.3,487.3],[978.4,493.1],[979.6,499.0],[980.0,505.0]]],["i_e","i_se",0,[[980.0,505.0],[979.5,511.5],[978.1,517.9],[975.7,524.2],[972.4,530.4],[968.1,536.4],[963.0,542.2],[957.1,547.8],[950.3,553.0]]],["i_se","i_s",0,[[950.3,553.0],[939.9,559.7],[928.1,565.6],[915.2,570.8],[901.4,575.1],[886.7,578.5],[871.5,581.0],[855.8,582.5],[840.0,583.0]]],["i_s","i_sw",0,[[840.0,583.0],[824.2,582.5],[808.5,581.0],[793.3,578.5],[778.6,575.1],[764.8,570.8],[751.9,565.6],[740.1,559.7],[729.7,553.0]]],["i_sw","i_w",0,[[729.7,553.0],[722.9,547.8],[717.0,542.2],[711.9,536.4],[707.6,530.4],[704.3,524.2],[701.9,517.9],[700.5,511.5],[700.0,505.0]]],["i_w","i_nw",0,[[700.0,505.0],[700.5,498.5],[701.9,492.1],[704.3,485.8],[707.6,479.6],[711.9,473.6],[717.0,467.8],[722.9,462.2],[729.7,457.0]]],["i_nw","i_n",0,[[729.7,457.0],[740.1,450.3],[751.9,444.4],[764.8,439.2],[778.6,434.9],[793.3,431.5],[808.5,429.0],[824.2,427.5],[840.0,427.0]]]]};
  const exits = { EXN: 'Haguenau', EXS: 'Colmar', EXWN: 'Saverne', EXW: 'Molsheim', EXE: 'Kehl', EXNE: 'Hœnheim', EXS2: 'Illkirch' };
  const districts = { nd: 'Neudorf', esp: 'Esplanade', r2: 'Robertsau', k: 'Koenigshoffen', h: 'Hautepierre', c: 'Cronenbourg', m: 'Meinau', o: 'Orangerie', p: 'Port du Rhin', i_s: 'Grande Île' };
  const exitIds = Object.keys(exits);
  const districtIds = Object.keys(districts);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const label = node => node === 'B' ? 'Schiltigheim' : exits[node] || districts[node];
  const km = distance => `${(distance * .005).toFixed(1).replace('.', ',')} km`;
  const clock = seconds => {
    const minutes = Math.floor(seconds / 60) % 1440;
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
  };
  const viewport = root.querySelector('.fm-viewport');
  const camera = root.querySelector('.fm-camera');
  const layer = root.querySelector('[data-fm-trucks]');
  const list = root.querySelector('[data-fm-list]');
  const card = root.querySelector('[data-fm-card]');
  const template = root.querySelector('template');
  const pin = root.querySelector('.fm-pin');
  const follow = root.querySelector('[data-fm-action="follow"]');
  const progress = root.querySelector('[data-fm-progress]');
  const completedPath = root.querySelector('[data-fm-completed]');
  const remainingPaths = root.querySelectorAll('[data-fm-remaining]');
  const otherPaths = root.querySelector('[data-fm-others]');
  const filterButtons = root.querySelectorAll('[data-fm-filter]');
  const fields = Object.fromEntries([...root.querySelectorAll('[data-fm-text]')].map(element => [element.dataset.fmText, element]));
  const vehicleNodes = new Map();
  let viewWidth = 0;
  let viewHeight = 0;
  let worldScale = 1;
  const adjacency = {};
  const state = { trucks: [], sequence: 0, selected: null, clock: 8 * 3600 + 12 * 60, done: 0, zoom: 1, follow: false, spawnIn: 3, filter: 'all', center: { x: 800, y: 450 } };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const text = (name, value, element = fields[name]) => {
    const content = String(value);
    if (element.textContent !== content) element.textContent = content;
  };
  const visible = truck => state.filter === 'all' || truck.type === state.filter;

  graph.e.forEach(([from, to, motorway, points]) => {
    let length = 0;
    for (let i = 1; i < points.length; i++) length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    (adjacency[from] ||= []).push({ to, motorway, points, length });
    (adjacency[to] ||= []).push({ to: from, motorway, points: points.slice().reverse(), length });
  });

  const route = (from, to) => {
    const distances = { [from]: 0 };
    const previous = {};
    const visited = new Set();
    for (;;) {
      let current = null;
      let distance = Infinity;
      for (const node of Object.keys(adjacency)) {
        if (!visited.has(node) && distances[node] < distance) { current = node; distance = distances[node]; }
      }
      if (current === null || current === to) break;
      visited.add(current);
      for (const edge of adjacency[current]) {
        const next = distance + edge.length / (edge.motorway ? 1.6 : 1) + 4;
        if (distances[edge.to] === undefined || next < distances[edge.to]) {
          distances[edge.to] = next;
          previous[edge.to] = { from: current, edge };
        }
      }
    }
    const chain = [];
    let current = to;
    while (current !== from) {
      const part = previous[current];
      chain.unshift(part.edge);
      current = part.from;
    }
    const points = [chain[0].points[0]];
    const cumulative = [0];
    const motorway = [];
    chain.forEach(edge => {
      edge.points.slice(1).forEach(point => {
        const last = points[points.length - 1];
        cumulative.push(cumulative[cumulative.length - 1] + Math.hypot(point[0] - last[0], point[1] - last[1]));
        points.push(point);
        motorway.push(edge.motorway);
      });
    });
    return { points, cumulative, motorway, length: cumulative[cumulative.length - 1] };
  };
  const setLeg = (truck, from, to) => Object.assign(truck, route(from, to), { from, to, distance: 0, index: 0, departure: state.clock });
  const spawn = (kind, type, select = false) => {
    const from = kind === 'in' || kind === 'drop' ? pick(exitIds) : 'B';
    const to = kind === 'out' ? pick(exitIds) : kind === 'in' ? 'B' : pick(districtIds);
    const number = ++state.sequence;
    const truck = { id: `t${number}`, number: `G2K-${String(number).padStart(2, '0')}`, type: type || pick(['Livraison', 'Déménagement']), kind, phase: 'go', wait: 0, speedFactor: .9 + Math.random() * .2, speed: 0, angle: null };
    setLeg(truck, from, to);
    truck.angle = positionAt(truck).angle;
    state.trucks.push(truck);
    if (select) state.selected = truck.id;
    return truck;
  };
  const positionAt = vehicle => {
    let index = vehicle.index || 0;
    while (index < vehicle.cumulative.length - 2 && vehicle.cumulative[index + 1] < vehicle.distance) index++;
    while (index > 0 && vehicle.cumulative[index] > vehicle.distance) index--;
    vehicle.index = index;
    const from = vehicle.points[index];
    const to = vehicle.points[index + 1];
    const part = Math.min(1, Math.max(0, (vehicle.distance - vehicle.cumulative[index]) / (vehicle.cumulative[index + 1] - vehicle.cumulative[index] || 1)));
    return { x: from[0] + (to[0] - from[0]) * part, y: from[1] + (to[1] - from[1]) * part, angle: Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI, index };
  };
  const status = truck => truck.wait > 0 ? (truck.type === 'Déménagement' ? 'Déchargement' : 'Livraison sur place') : exits[truck.to] && truck.length - truck.distance < 160 ? 'Sortie de zone' : exits[truck.from] && truck.distance < 140 ? 'Entrée en zone' : truck.to === 'B' ? 'Retour au dépôt' : 'En route';
  const pathData = points => points.map((point, index) => `${index ? 'L' : 'M'}${point[0].toFixed(1)} ${point[1].toFixed(1)}`).join(' ');

  ['out', 'in', 'city', 'drop', 'city', 'out'].forEach((kind, index) => {
    const truck = spawn(kind, index === 2 ? 'Déménagement' : index === 4 ? 'Livraison' : null);
    truck.distance = truck.length * (.12 + Math.random() * .55);
    truck.departure -= truck.distance / 45 * 20;
    truck.speed = 40 * truck.speedFactor;
    truck.angle = positionAt(truck).angle;
  });
  state.selected = state.trucks[2].id;

  const ambient = [];
  const ambientRoutes = [['EXN', 'EXS'], ['EXE', 'EXWN'], ['EXS2', 'EXNE'], ['EXW', 'EXE'], ['EXS', 'EXWN'], ['EXNE', 'EXS2']].map(([from, to]) => route(from, to));
  const ambientLayer = root.querySelector('[data-fm-ambient]');
  for (let index = 0; index < 28; index++) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    node.setAttribute('r', index % 4 === 0 ? '1.8' : '1.35');
    node.setAttribute('class', index % 4 === 0 ? 'fm-dot fm-dot-warm' : 'fm-dot');
    ambientLayer.append(node);
    const road = ambientRoutes[index % ambientRoutes.length];
    ambient.push({ ...road, node, distance: Math.random() * road.length, index: 0, speed: 20 + Math.random() * 22 });
  }

  const createItem = truck => {
    const li = document.createElement('li');
    li.innerHTML = '<button type="button" class="fm-item" aria-pressed="false"><span class="fm-item-top"><b></b><span class="fm-badge"></span></span><span class="fm-item-route"><span></span><svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7h20m-5-5 5 5-5 5"/></svg><span></span></span><span class="fm-item-bar"><i></i></span><span class="fm-item-meta"></span></button>';
    const button = li.firstElementChild;
    button.dataset.fmTruck = truck.id;
    button.querySelector('b').textContent = truck.number;
    button.querySelector('.fm-badge').textContent = truck.type;
    button.dataset.type = truck.type;
    const [from, to] = button.querySelectorAll('.fm-item-route > span');
    return { li, item: button, from, to, bar: button.querySelector('.fm-item-bar i'), meta: button.querySelector('.fm-item-meta') };
  };
  const syncVehicles = () => {
    const ids = new Set(state.trucks.map(truck => truck.id));
    vehicleNodes.forEach((nodes, id) => {
      if (!ids.has(id)) { nodes.button.remove(); nodes.li.remove(); vehicleNodes.delete(id); }
    });
    state.trucks.forEach(truck => {
      if (vehicleNodes.has(truck.id)) return;
      const button = template.content.firstElementChild.cloneNode(true);
      button.dataset.fmTruck = truck.id;
      button.dataset.type = truck.type;
      button.querySelector('.fm-truck-tag').textContent = truck.number;
      layer.append(button);
      const nodes = { button, body: button.querySelector('.fm-truck-body'), ...createItem(truck) };
      list.append(nodes.li);
      vehicleNodes.set(truck.id, nodes);
    });
  };
  const clampCenter = (x, y) => {
    const halfWidth = Math.min(800, viewWidth / (worldScale * state.zoom * 2));
    const halfHeight = Math.min(450, viewHeight / (worldScale * state.zoom * 2));
    return { x: Math.min(1600 - halfWidth, Math.max(halfWidth, x)), y: Math.min(900 - halfHeight, Math.max(halfHeight, y)) };
  };
  const updateCamera = selected => {
    const target = state.follow && selected ? positionAt(selected) : state.center;
    const { x, y } = clampCenter(target.x, target.y);
    if (!state.follow) state.center = { x, y };
    camera.style.transform = `translate(-50%, -50%) scale(${state.zoom}) translate(${(800 - x) / 16}%, ${(450 - y) / 9}%)`;
    camera.style.setProperty('--fm-marker-scale', String(1 / Math.sqrt(state.zoom)));
  };
  const renderScene = () => {
    syncVehicles();
    const selected = state.trucks.find(truck => truck.id === state.selected);
    const others = [];
    state.trucks.forEach(truck => {
      const point = positionAt(truck);
      const nodes = vehicleNodes.get(truck.id);
      const active = truck.id === state.selected;
      const shown = visible(truck);
      const edge = Math.min(point.x, 1600 - point.x, point.y, 900 - point.y);
      const dock = truck.to === 'B' ? Math.min(1, (truck.length - truck.distance) / 20) : truck.from === 'B' ? Math.min(1, .25 + truck.distance / 25) : 1;
      nodes.button.style.left = `${point.x / 16}%`;
      nodes.button.style.top = `${point.y / 9}%`;
      nodes.button.style.opacity = String(Math.max(0, Math.min(1, (edge + 18) / 34)) * dock * (shown ? 1 : .18));
      nodes.button.tabIndex = shown ? 0 : -1;
      nodes.body.style.transform = `rotate(${truck.angle}deg)`;
      nodes.button.classList.toggle('is-selected', active);
      nodes.button.classList.toggle('is-muted', !shown);
      nodes.button.classList.toggle('is-stopped', truck.wait > 0 || truck.speed < 14);
      nodes.button.classList.toggle('is-docking', (truck.to === 'B' && truck.length - truck.distance < 70) || (truck.from === 'B' && truck.distance < 70));
      nodes.button.setAttribute('aria-pressed', String(active));
      nodes.button.setAttribute('aria-label', `Camion ${truck.number}, ${truck.type.toLowerCase()}, ${status(truck).toLowerCase()}, vers ${label(truck.to)}`);
      if (active) {
        completedPath.setAttribute('d', pathData(truck.points.slice(0, point.index + 1).concat([[point.x, point.y]])));
        const remaining = truck.wait > 0 ? 'M0 0' : pathData([[point.x, point.y]].concat(truck.points.slice(point.index + 1)));
        remainingPaths.forEach(path => path.setAttribute('d', remaining));
      } else if (truck.wait <= 0 && shown) others.push(pathData([[point.x, point.y]].concat(truck.points.slice(point.index + 1))));
    });
    otherPaths.setAttribute('d', others.join(' ') || 'M0 0');
    ambient.forEach(dot => {
      const point = positionAt(dot);
      dot.node.setAttribute('cx', point.x.toFixed(1));
      dot.node.setAttribute('cy', point.y.toFixed(1));
    });
    pin.hidden = !selected || selected.to === 'B';
    if (!pin.hidden) {
      const [x, y] = graph.n[selected.to];
      pin.style.left = `${Math.max(30, Math.min(1570, x)) / 16}%`;
      pin.style.top = `${Math.max(70, Math.min(870, y)) / 9}%`;
      text('pin', label(selected.to));
    }
    updateCamera(selected);
  };
  const renderDetails = () => {
    state.trucks.forEach(truck => {
      const nodes = vehicleNodes.get(truck.id);
      if (!nodes) return;
      const active = truck.id === state.selected;
      nodes.li.hidden = !visible(truck);
      nodes.item.classList.toggle('is-selected', active);
      nodes.item.setAttribute('aria-pressed', String(active));
      text('', label(truck.from), nodes.from);
      text('', label(truck.to), nodes.to);
      text('', `${status(truck)} · ${km(Math.max(0, truck.length - truck.distance))}`, nodes.meta);
      nodes.item.classList.toggle('is-stopped', truck.wait > 0);
      nodes.bar.style.width = `${Math.round(truck.distance / truck.length * 100)}%`;
    });
    const truck = state.trucks.find(vehicle => vehicle.id === state.selected);
    card.hidden = !truck;
    text('active', state.trucks.length);
    text('done', state.done);
    text('clock', clock(state.clock));
    root.querySelectorAll('[data-fm-spawn]').forEach(button => { button.disabled = state.trucks.length >= 11; });
    if (!truck) return;
    const remaining = Math.max(0, truck.length - truck.distance);
    const minutes = Math.max(1, Math.round(remaining / 45 * 20 / 60));
    const percentage = Math.round(truck.distance / truck.length * 100);
    card.dataset.type = truck.type;
    card.classList.toggle('is-stopped', truck.wait > 0);
    text('number', truck.number);
    text('status', status(truck));
    text('type', truck.type);
    text('from', label(truck.from));
    text('to', label(truck.to));
    text('remaining', km(remaining));
    text('eta', truck.wait > 0 ? 'Sur place' : `≈ ${minutes} min`);
    text('speed', `${Math.round(truck.speed * .9)} km/h`);
    progress.setAttribute('aria-valuenow', String(percentage));
    progress.setAttribute('aria-valuetext', `${percentage} % du trajet`);
    progress.querySelector('span').style.width = `${percentage}%`;
    follow.setAttribute('aria-pressed', String(state.follow));
    text('follow', state.follow ? 'Vue libre' : 'Suivre');
  };
  const render = () => { renderScene(); renderDetails(); };
  const ensureSelection = () => {
    const current = state.trucks.find(truck => truck.id === state.selected);
    if (!current || !visible(current)) state.selected = (state.trucks.find(visible) || state.trucks[0])?.id;
  };
  const step = dt => {
    state.clock += dt * 20;
    state.trucks.forEach(truck => {
      if (truck.wait > 0) {
        truck.wait -= dt;
        truck.speed = 0;
        if (truck.wait <= 0) {
          truck.wait = 0;
          setLeg(truck, truck.to, truck.kind === 'drop' ? pick(exitIds) : 'B');
          truck.phase = 'back';
        }
        return;
      }
      const point = positionAt(truck);
      let speed = 40 * (truck.motorway[point.index] ? 1.9 : 1) * truck.speedFactor;
      speed *= Math.min(exits[truck.from] ? 1 : Math.min(1, .3 + truck.distance / 80), exits[truck.to] ? 1 : Math.min(1, .22 + (truck.length - truck.distance) / 80));
      truck.speed = speed;
      truck.distance = Math.min(truck.length, truck.distance + speed * dt);
      const turn = ((point.angle - truck.angle + 540) % 360 + 360) % 360 - 180;
      truck.angle += turn * Math.min(1, dt * 9);
      if (truck.distance >= truck.length) {
        if (truck.phase === 'go' && (truck.kind === 'city' || truck.kind === 'drop')) truck.wait = truck.type === 'Déménagement' ? 5 : 3;
        else { truck.gone = true; state.done++; }
      }
    });
    state.trucks = state.trucks.filter(truck => !truck.gone);
    if (!state.trucks.length) spawn('city');
    state.spawnIn -= dt;
    if (state.spawnIn <= 0) {
      state.spawnIn = 2.6 + Math.random() * 3;
      if (state.trucks.length < 7) spawn(pick(['out', 'in', 'city', 'drop']), state.filter === 'all' ? null : state.filter);
    }
    if (!state.trucks.some(truck => truck.id === state.selected)) state.follow = false;
    ensureSelection();
    ambient.forEach(dot => {
      dot.distance += dot.speed * dt;
      if (dot.distance > dot.length) { dot.distance %= dot.length; dot.index = 0; }
    });
  };

  root.addEventListener('click', event => {
    if (dragged) { dragged = false; return; }
    const truckButton = event.target.closest('[data-fm-truck]');
    if (truckButton) {
      state.selected = truckButton.dataset.fmTruck;
      if (truckButton.classList.contains('fm-item') && state.zoom > 1 && !state.follow) state.center = positionAt(state.trucks.find(truck => truck.id === state.selected));
    }
    const filterButton = event.target.closest('[data-fm-filter]');
    if (filterButton) {
      state.filter = filterButton.dataset.fmFilter;
      filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button === filterButton)));
      ensureSelection();
    }
    const spawnButton = event.target.closest('[data-fm-spawn]');
    if (spawnButton && state.trucks.length < 11) {
      const type = spawnButton.dataset.fmSpawn;
      if (state.filter !== 'all' && state.filter !== type) {
        state.filter = 'all';
        filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.fmFilter === 'all')));
      }
      spawn('city', type, true);
    }
    const action = event.target.closest('[data-fm-action]')?.dataset.fmAction;
    if (action === 'zoom-in') state.zoom = Math.min(3.2, state.zoom * 1.35);
    if (action === 'zoom-out') state.zoom = Math.max(1, state.zoom / 1.35);
    if (action === 'overview') { state.zoom = 1; state.follow = false; state.center = { x: 800, y: 450 }; }
    if (action === 'follow') { state.follow = !state.follow; state.zoom = state.follow ? 2.1 : 1; }
    if (truckButton || filterButton || spawnButton || action) render();
    if (spawnButton) vehicleNodes.get(state.selected)?.li.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  });

  let drag = null;
  let dragged = false;
  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('button')) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, center: { ...state.center } };
    const followed = state.follow && state.trucks.find(truck => truck.id === state.selected);
    if (followed) { const point = positionAt(followed); drag.center = clampCenter(point.x, point.y); }
  });
  viewport.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!dragged && Math.hypot(dx, dy) < 5) return;
    if (!dragged) { dragged = true; viewport.setPointerCapture(event.pointerId); viewport.classList.add('is-dragging'); }
    state.follow = false;
    const scale = worldScale * state.zoom;
    state.center = { x: drag.center.x - dx / scale, y: drag.center.y - dy / scale };
    renderScene();
  });
  const endDrag = () => {
    if (!drag) return;
    drag = null;
    viewport.classList.remove('is-dragging');
    renderDetails();
    setTimeout(() => { dragged = false; }, 0);
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('dblclick', event => {
    if (event.target.closest('button')) return;
    const rect = camera.getBoundingClientRect();
    state.follow = false;
    state.center = { x: (event.clientX - rect.left) / rect.width * 1600, y: (event.clientY - rect.top) / rect.height * 900 };
    state.zoom = Math.min(3.2, state.zoom * 1.5);
    render();
  });

  const resize = () => {
    viewWidth = viewport.clientWidth;
    viewHeight = viewport.clientHeight;
    const width = Math.max(viewWidth, viewHeight * 16 / 9, 960);
    worldScale = width / 1600;
    camera.style.width = `${width}px`;
    renderScene();
  };
  new ResizeObserver(resize).observe(viewport);
  resize();
  render();
  requestAnimationFrame(() => viewport.classList.add('is-ready'));
  let inView = false;
  let frame = 0;
  let last = 0;
  let detailsAt = 0;
  let drawnAt = 0;
  const playing = () => inView && !document.hidden && !reducedMotion.matches && !document.body.classList.contains('motion-paused');
  const tick = now => {
    const elapsed = last ? Math.min(.08, (now - last) / 1000) : 0;
    last = now;
    step(elapsed * 1.5);
    if (now - drawnAt >= 1000 / 30) { renderScene(); drawnAt = now; }
    if (now - detailsAt >= 200) { renderDetails(); detailsAt = now; }
    frame = playing() ? requestAnimationFrame(tick) : 0;
  };
  const updatePlayback = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (playing()) frame = requestAnimationFrame(tick);
  };
  new IntersectionObserver(entries => {
    inView = entries[0].intersectionRatio >= .1;
    updatePlayback();
  }, { threshold: .1 }).observe(viewport);
  document.querySelector('[data-motion-toggle]').addEventListener('click', updatePlayback);
  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
  window.addEventListener('pageshow', updatePlayback);
})();

const levels=[
['Raster displays','CRT & pixel rates',8,'#bc96ff'],
['3D projection','Viewing & depth',7,'#5fe2fd'],
['Transformations','Matrices & mirrors',10,'#ff91bb'],
['Line drawing','DDA & circles',8,'#ffbf61'],
['Clipping','Lines & polygons',9,'#66e3ad'],
['Fills & curves','Regions & splines',6,'#9faaff']]
const cards=[]
function lesson(level,id,name,source,copy,info,work,ask,answer,why,options){
cards.push({level,id,name,source,copy,info:info.split('|'),work,ask,answer,why,options:options?.split('|')})}
lesson(0,'rate','Pixels per second','Both papers · Q12 · 15 marks',
'Multiply width by height to get pixels per frame. Multiply by the refresh rate to get pixels per second.',
'A raster frame contains W × H pixels. The display controller reads the frame buffer to refresh the screen.|At 60 frames/s, all visible pixels are read 60 times each second. Assume one access per visible pixel per frame and ignore blanking.|Write units at every step. Pixel rate is different from bit rate. Colour depth is needed only for bits per second.',
'640 × 480 = 307,200 pixels/frame. At 60 Hz this gives 18,432,000 pixels/s. The other display gives 1,280 × 1,024 × 60 = 78,643,200 pixels/s. Its rate is about 4.27 times higher.',
'At 60 Hz, how many pixels per second does the 1280 × 1024 display access?','78643200','1,310,720 pixels/frame × 60 frames/s = 78,643,200 pixels/s. Show both systems in Q12.')
lesson(0,'scan','Raster vs random scan','Paper B · Q1 / 2024 · Q5',
'A raster display refreshes rows of pixels from a frame buffer. A random scan display traces lines from a display list.',
'Raster architecture follows CPU → frame buffer → video controller → monitor. Each memory location represents a pixel value or colour index. A controller reads rows in sequence.|Random scan follows CPU → display list → display processor → vector display. A beam traces the specified lines repeatedly. Refresh time depends on the number of lines.|Raster suits photographs and filled areas but can show stair steps. Vector displays give smooth line drawings but complex scenes can flicker.',
'Draw a triangle twice. On the first screen draw horizontal scan rows across the entire display. On the second trace only the three sides. Label the two memory stores.',
'What memory holds pixel values in a raster display?','frame buffer','The frame buffer stores the image. A display list stores drawing instructions.')
lesson(0,'crt','Shadow-mask CRT','Both papers · Q2 · 5 marks',
'Three electron guns fire through a perforated metal mask. Each beam excites its matching red, green or blue phosphor.',
'A cathode ray tube forms light when focused electrons strike phosphor. The control grid adjusts intensity. Deflection coils steer the beams.|A metal sheet with tiny holes sits just behind the screen. The three angles direct each beam to the correct dot in an RGB group. Relative intensities produce different colours.|Advantages include good colour separation and many colours. The mask absorbs electrons, reducing brightness and generating heat. Misalignment can cause colour errors.',
'For yellow, excite red and green and leave blue off. Draw three guns, a perforated mask and a labelled RGB group. The mask selects the beam paths.',
'Why does the shadow mask reduce brightness?','It blocks some electrons','Metal between the holes absorbs part of the beam energy.','It blocks some electrons|It lowers the refresh rate|It converts pixels to lines')
lesson(1,'proj','Parallel vs perspective','2024 · Q10 / Paper B · Q4, Q11(ii)',
'Parallel projectors keep their direction. Perspective projectors meet at a centre, so distant objects look smaller.',
'Projection maps a 3D object onto a 2D plane. In parallel projection all projectors have the same direction. Orthographic rays are perpendicular to the plane, oblique rays are inclined.|For an orthographic view along z, (x,y,z) → (x,y). Parallel edges stay parallel when they do not collapse. CAD uses this to compare dimensions.|Perspective uses a finite centre of projection. Looking along +z with image plane z = d, use (dx/z, dy/z). Receding parallel lines can share a vanishing point. Games and cameras use this depth effect.',
'At d = 5, (4,6,10) becomes (2,3). Double z to 20 and it becomes (1,1.5). In the orthographic view both give (4,6). Draw parallel rays beside converging rays and label the plane.',
'At d = 5, what is the projected x for (8,6,20) in perspective?','2','x′ = d × x / z = 5 × 8 / 20 = 2. Orthographic x would stay 8.')
lesson(1,'depth','Z-buffer visibility','2024 · Q13(b) / Paper B · Q5',
'The depth buffer stores the nearest depth at each pixel. A closer fragment updates both the depth and the colour.',
'Hidden surface detection removes portions obscured by nearer opaque objects. Use one depth value and one colour per pixel.|Assume smaller depth means nearer. Initialise depths to infinity and colours to the background. Rasterise each surface. At each covered pixel compute z.|If z < stored depth, write z and its colour. Otherwise keep the old values. No polygon sorting is required. Extra memory and depth precision are limitations.',
'At one pixel, red at 8 arrives first. Blue at 3 replaces it. Green at 6 fails the test. The result is blue with depth 3. Depth cueing instead varies visibility or contrast with distance.',
'A pixel holds z = 4. Fragments at 7, 2 and 5 arrive. What depth remains?','2','Only 2 passes the smaller-depth test. The final colour belongs to that fragment.')
lesson(2,'basic','2D transformations','2024 · Q1, Q3, Q13(c)',
'Translation adds offsets. Scaling multiplies coordinates. Rotation turns a point. Shearing shifts one coordinate in proportion to the other.',
'Represent (x,y) as column [x,y,1]ᵀ. A common 3 × 3 format lets translation combine with other transforms. Matrix rows below are separated by slashes.|Translation T = [1 0 tx / 0 1 ty / 0 0 1]. Scaling S = [sx 0 0 / 0 sy 0 / 0 0 1]. For anticlockwise rotation R = [c −s 0 / s c 0 / 0 0 1], c = cos θ and s = sin θ.|X shear uses x′ = x + ky, y′ = y. Y shear uses y′ = y + kx, x′ = x. Reflect across X by negating y, across Y by negating x.',
'Apply x shear k = 2 to (2,3). The result is (2 + 2 × 3, 3) = (8,3). A rectangle becomes a parallelogram. In contrast, a 90° anticlockwise turn gives (−3,2).',
'For x shear k = 3, what is the new x of (4,2)?','10','x′ = 4 + 3 × 2 = 10. The y coordinate remains 2.')
lesson(2,'composite','Composite matrices','Paper B · Q13(ii) / 2024 · Q1',
'With column vectors the rightmost matrix acts first. For rotation followed by scaling, multiply S by R.',
'A composite transformation combines multiple operations into one matrix. For P′ = S R P, first rotate, then scale. Matrix multiplication generally depends on order.|Multiplication gives SR = [sx·c −sx·s 0 / sy·s sy·c 0 / 0 0 1]. Reuse this matrix on every vertex.|About a fixed point F, subtract F, transform, then add F back. For rotation use T(F) R T(−F). Scaling about F uses the same pattern with S.',
'Rotate (2,1) by 90° anticlockwise to (−1,2). Scale by (2,3) to (−2,6). Reversing the order gives (−3,4). For fixed C(5,2), doubling A(0,0) gives C + 2(A − C) = (−5,−2).',
'Rotate (3,4) by +90°, then scale x by 2 and y by 3. Enter x,y.','-8,9','(3,4) → (−4,3) → (−8,9). A positive angle is anticlockwise in Cartesian axes.')
lesson(2,'mirror','Reflect the triangle','2024 · Q9 / Paper B · Q10(i)',
'Find the mirror line, drop a perpendicular and extend it by the same distance. The foot is the midpoint of each reflected pair.',
'The line through (1,3) and (−1,−1) has slope 4/2 = 2. Thus y = 2x + 1, or 2x − y + 1 = 0. Its normal is (2,−1).|For ax + by + c = 0 let t = (ax + by + c)/(a² + b²). The foot is (x − at, y − bt). Double the displacement to get (x − 2at, y − 2bt).|Here t = (2x − y + 1)/5, so x′ = x − 4t and y′ = y + 2t. Apply the formula to each vertex and join the new points.',
'A(0,3) has t = −2/5, so A′ = (8/5,11/5). B(2,0) has t = 1, so B′ = (−2,2). C(3,2) has t = 1, so C′ = (−1,4). Check the midpoint of BB′ is (0,1) on y = 2x + 1.',
'Reflect C(3,2) about y = 2x + 1. Enter x,y.','-1,4','t = (6 − 2 + 1)/5 = 1. C′ = (3 − 4, 2 + 2).')
lesson(3,'dda','DDA line drawing','2024 · Q11 / Paper B · Q11(i)',
'DDA divides both coordinate differences by the larger absolute difference. Add the increments and round only when plotting.',
'The Digital Differential Analyzer samples the ideal line at regular intervals. A good line is straight, connected, accurate and evenly bright, includes endpoints, works in all directions and is quick to draw.|Compute dx = x₂ − x₁, dy = y₂ − y₁. Set N = max(abs(dx), abs(dy)). If N is zero, plot one pixel. Otherwise use increments dx/N and dy/N.|Start at the first endpoint. Plot the nearest pixel, then add the increments N times, plotting each result. Keep fractions between steps. DDA is simple but uses fractional arithmetic and can accumulate error.',
'From (0,0) to (6,3), N = 6. Increments are 1 and 0.5. Round halves up. Plot (0,0), (1,1), (2,1), (3,2), (4,2), (5,3), (6,3). Draw a table with step, x, y and pixel.',
'From (2,1) to (8,4), how many pixels are plotted including both endpoints?','7','N = max(6,3) = 6 increments. Include the starting pixel for 7 points.')
lesson(3,'bres','Bresenham’s line','Unit II · syllabus backup',
'Bresenham uses an integer decision parameter. For a shallow rising line, a negative value chooses east, otherwise choose north-east.',
'For 0 ≤ slope ≤ 1 and increasing x, each step advances x. Choose either E(x+1,y) or NE(x+1,y+1). Start with p = 2dy − dx.|If p < 0 choose E and add 2dy to p. Otherwise choose NE and add 2dy − 2dx. Plot until the final endpoint.|Swap major axes for steep lines and adjust signs for other directions. Integer updates avoid DDA’s repeated rounding.',
'From (0,0) to (5,3), p starts at 1. The decisions use 1, −3, 3, −1, 5. Plot (0,0), (1,1), (2,1), (3,2), (4,2), (5,3).',
'With dx = 7 and dy = 2, what is the initial p?','-3','2 × 2 − 7 = −3, so choose east.')
lesson(3,'circle','Midpoint circle','Paper B · Q3 · 5 marks',
'Start at zero and the radius. Compute one octant, then swap coordinates and change signs to get the symmetric points.',
'For a circle centred at the origin, x² + y² = r². Start at (0,r) with p = 1 − r. Test the midpoint between E and SE.|Using old x and y, if p < 0 use p + 2x + 3 and move E. Otherwise use p + 2x − 2y + 5 and move SE. Increase x every time and decrease y only for SE.|While x ≤ y, plot (±x,±y) and (±y,±x). Add the centre coordinates for a translated circle. Symmetry saves work.',
'For r = 5, (x,y,p) takes (0,5,−4), (1,5,−1), (2,5,4), (3,4,3). The next point (4,3) crosses the diagonal, so stop.',
'For radius 8, what is the initial midpoint decision value?','-7','p = 1 − 8 = −7. The first move is E.')

lesson(4,'cohen','Region codes','2024 · Q6, Q13(d) / Paper B · Q9',
'Accept if both codes are zero. Reject if their bitwise AND is nonzero. Otherwise clip one endpoint and test again.',
'Clipping removes parts outside the viewing region. For a rectangle use four bits in Top, Bottom, Right, Left order. Top = 1000, bottom = 0100, right = 0010, left = 0001. Combine bits at corners.|Assign each endpoint its code. OR = 0 accepts. AND ≠ 0 rejects. Otherwise take a nonzero code and intersect the line with one indicated boundary.|For a horizontal edge y = b use x = x₁ + dx(b − y₁)/dy. For a vertical edge x = a use y = y₁ + dy(a − x₁)/dx. Replace the endpoint and repeat.',
'In [0,4] × [0,4], (−2,2) to (6,2) has codes 0001 and 0010. Clip left to (0,2), then right to (4,2). Both new codes are 0000.',
'In Top, Bottom, Right, Left order, what code represents top left?','1001','Top 1000 combined with left 0001 gives 1001.')
lesson(4,'trap','The invisible line','Paper B · Q10(ii) · numerical',
'A zero AND does not prove visibility. Replace an outside endpoint by its boundary intersection and recompute its code.',
'Take x from 20 to 60 and y from 20 to 40. P(40,80) is above, code 1000. Q(120,30) is right, code 0010. Their AND is zero.|The segment has dx = 80 and dy = −50. Intersect the top boundary at y = 40. The parameter is (40 − 80)/(−50) = 0.8.|At t = 0.8, x = 40 + 80 × 0.8 = 104. The new endpoint (104,40) has code 0010. Both endpoints now share the right bit. Reject the whole segment.',
'Check independently at x = 60. The parameter is 20/80 = 0.25, so y = 80 − 50 × 0.25 = 67.5. The segment exits the x range before entering the y range.',
'What is the x coordinate when the segment first touches the extended top edge y = 40?','104','Both (104,40) and (120,30) are right of x = 60. No visible segment remains.')
lesson(4,'liang','Liang–Barsky','Paper B · Q9 · 15 marks',
'Liang-Barsky keeps a parameter interval. Take the maximum entering value and the minimum leaving value, then compare them.',
'Write P(t) = P₀ + t(dx,dy), 0 ≤ t ≤ 1. For left, right, bottom, top use p = [−dx,dx,−dy,dy] and q = [x₀−xmin,xmax−x₀,y₀−ymin,ymax−y₀].|Start E = 0, L = 1. If p < 0 set E = max(E,q/p). If p > 0 set L = min(L,q/p). For p = 0 reject if q < 0, otherwise skip that boundary. Reject if E > L. Else output P(E), P(L).|Both algorithms take O(1) time and space for a fixed rectangle. Cohen–Sutherland quickly accepts or rejects obvious cases. Liang–Barsky often needs fewer endpoint calculations for crossing lines but uses ratios and must handle parallel lines.',
'Clip (−2,2) to (6,2) against [0,4]². Left gives −2/−8 = 0.25, right gives 6/8 = 0.75. Both horizontal edges are parallel and satisfied. Endpoints are (0,2) and (4,2).',
'If E = 0.8 and L = 0.25, what do you do?','Reject','E > L leaves no common interval. Equality would leave a point.','Keep the line|Reject|Swap E and L')
lesson(4,'poly','Polygon clipping','Unit IV · syllabus backup',
'For each boundary, keep inside vertices and add crossings. Feed the output list into the next boundary.',
'Sutherland–Hodgman processes every edge of the subject polygon against each edge of a convex clipping window. Include the edge from last vertex back to first.|Inside to inside emits the end vertex. Inside to outside emits the intersection. Outside to inside emits the intersection then the end vertex. Outside to outside emits nothing.|Pass the new vertex list to the next boundary. A single list can be awkward if the result has disconnected parts.',
'Clip the rectangle (−2,1), (3,1), (3,3), (−2,3) against x ≥ 0. The new left vertices are (0,1) and (0,3). Both right vertices remain.',
'Which vertices do you output on an outside-to-inside crossing?','Intersection then end','Record the entrance point and keep the inside endpoint.','End only|Intersection only|Intersection then end')
lesson(5,'fill','Flood vs boundary fill','Paper B · Q13(i)',
'Flood fill replaces connected pixels of the original colour. Boundary fill stops at the border or the new colour.',
'Start with an interior seed and a stack. For flood fill, record the seed colour. If old equals new, stop. For boundary fill choose a closed border colour distinct from the fill.|Pop a pixel and skip out-of-bounds positions. Flood fill skips any pixel unlike old. Boundary fill skips border or new. Paint an eligible pixel before pushing its neighbours. Repeat until the stack is empty.|Four neighbours use up, down, left, right. Eight add diagonals. A gap can let boundary fill escape. A stack avoids deep recursive calls but can use substantial memory.',
'Draw a black box with a white interior and a pink patch. Start on white. Flood changes the white region only. Boundary fill can recolour both white and pink until black. Mark the seed and four arrows.',
'Which method replaces only connected pixels matching the original colour?','flood fill','Flood fill tests the original colour. Boundary fill tests the border and the replacement colour.')
lesson(5,'curve','Bézier and B-splines','Both papers · Q7 / Paper B · Q8',
'A Bezier curve passes through its first and last control points. It stays inside the convex hull of all its control points.',
'A degree-n Bézier curve uses n+1 control points and Bernstein weights. The weights are nonnegative and sum to one on [0,1]. The curve lies in the convex hull of all controls.|It interpolates the endpoints and the first and last control segments set the end tangent directions when nonzero. Interior controls need not lie on the curve. Moving a control generally affects the whole curve.|A spline joins polynomial pieces at knots with chosen continuity. B-splines use local basis functions. Moving a control usually changes only nearby spans. Used for fonts, CAD and animation paths.',
'A quadratic has B(t) = (1−t)²P₀ + 2t(1−t)P₁ + t²P₂. For (0,0), (2,4), (4,0), the weights at t = 0.5 are ¼, ½, ¼. The result is (2,2).',
'What degree is a standard Bezier curve represented by four control points, assuming no degree reduction?','3','Degree n uses n + 1 controls. Four controls define a cubic.')
const extra={
chars:'A bitmap character uses a grid of stored pixels. The renderer copies the grid into the frame buffer. It is fast at the designed size but enlargement can be blocky. A stroke character stores lines or curves, scales their coordinates and rasterises them. It scales well but requires drawing work. Sketch an A once on a grid and once as three strokes.',
parts:'A graphics system takes input from a mouse, keyboard or digitiser. The CPU runs the application and the GPU transforms and rasterises primitives. Memory holds geometry, textures and the frame buffer. The controller refreshes a monitor. Printers and plotters provide hard copy. Graphics software connects the stages. Draw input → CPU/GPU → memory → output.',
soft:'Graphics software creates, edits, renders and displays visual data. Applications such as Blender and GIMP provide modelling or image editing. APIs such as OpenGL expose drawing operations. Drivers relay commands to hardware. For example, a CAD application transforms a part, then renders a view for the display.',
types:'A window selects a world region. A viewport is its display area. Model → world → view → clip → viewport. Point clipping tests coordinates. Line clipping shortens segments. Polygon clipping rebuilds vertices. Curve clipping keeps visible spans. Text clipping can act on strings, characters or parts of glyphs. Exterior clipping keeps the outside.',
clip3:'Clip a 3D scene against six view-volume planes, left, right, bottom, top, near and far. Test points against all half-spaces. For lines use six-bit outcodes or intersect parameter intervals. Clip polygon edges against each plane in turn, adding intersections. In a perspective pipeline, clip homogeneous coordinates before dividing by w. This removes geometry outside the view, while depth testing removes occluded fragments.'
}
const papers=[
[['Why use homogeneous coordinates?','basic'],['Explain shadow-mask CRT, its advantages and disadvantages.','crt'],['Explain shearing with an example.','basic'],['Compare stroke and bitmap character generation.','chars'],['What is the role of a raster frame buffer?','scan'],['Define clipping and explain its types.','types cohen'],['List properties of Bézier curves.','curve'],['Describe the components of computer graphics.','parts'],['Reflect A(0,3), B(2,0), C(3,2) about the line through (1,3) and (−1,−1).','mirror'],['Define projection. Compare parallel and perspective with diagrams.','proj'],['Explain the DDA algorithm with a detailed example.','dda'],['Find pixels accessed per second at 60 fps for 640 × 480 and 1280 × 1024.','rate'],['Explain any three • Bézier and B-spline, Z-buffer, translation and rotation, Cohen–Sutherland, graphics software.','curve depth basic cohen soft']],
[['Compare architecture and operation of raster and random scans.','scan'],['Explain shadow-mask CRT with advantages and disadvantages.','crt'],['Explain midpoint circle drawing with an example.','circle'],['Compare parallel and perspective projections.','proj'],['Define hidden surface detection and explain Z-buffering.','depth'],['Discuss 3D clipping methods.','clip3'],['List properties of Bézier curves.','curve'],['Describe splines, their use and significance.','curve'],['Compare Cohen–Sutherland and Liang–Barsky for cost, efficiency and different clipping cases.','cohen liang'],['Reflect A(0,3), B(2,0), C(3,2) about the line through (1,3) and (−1,−1). Clip P(40,80) to Q(120,30) against [20,60] × [20,40].','mirror trap'],['Describe good line drawing criteria. Compare orthographic and perspective projections.','dda proj'],['Find pixels accessed per second at 60 fps for 640 × 480 and 1280 × 1024.','rate'],['Explain flood and boundary fill with an example. Give a composite matrix for rotation followed by scaling.','fill composite']]]
const exam=[
['What does a shadow mask do?','Directs RGB beams to matching phosphors','Stores pixel colours','Increases the beam current','crt'],
['Which store does a vector display use?','Display list','Z-buffer','Pixel map','scan'],
['Which shear leaves y unchanged?','X shear','Y shear','Both shears','basic'],
['A circle has radius 6. Find the starting decision parameter.','-5','5','-6','circle'],
['Which property holds for a cubic Bézier?','It stays in the convex hull','It crosses every control','It always has local control','curve'],
['A blue fragment at 6 meets red at 4. Smaller is nearer. Which survives?','Red','Blue','Both','depth'],
['Which fill can cross an interior colour change?','Boundary fill','Flood fill','Neither','fill'],
['Which code means bottom right in TBRL order?','0110','0101','1010','cohen'],
['Raster display calculation',['rate','Find pixels/s for 640 × 480 at 60 Hz.','18432000','307,200 × 60 = 18,432,000 pixels/s.'],['rate','Find pixels/s for 1280 × 1024 at 60 Hz.','78643200','1,310,720 × 60 = 78,643,200 pixels/s.'],['rate','At 75 Hz, how many pixels/s for 800 × 600?','36000000','480,000 × 75 = 36,000,000.']],
['Projection and depth',['proj','Which parallel projection uses rays perpendicular to the plane?','orthographic','Orthographic projectors meet the plane at right angles.'],['proj','Project (6,8,12) with d = 6. Enter x,y.','3,4','Multiply both coordinates by 6/12.'],['depth','With smaller nearer, what depth survives 5, 8, 3, 4?','3','Keep the minimum depth.']],
['Reflect a triangle',['mirror','Mirror line through (1,3) and (−1,−1). What is its slope?','2','Rise 4 divided by run 2.'],['mirror','Reflect B(2,0) in that line. Enter x,y.','-2,2','t = 1, so subtract 4 from x and add 2 to y.'],['mirror','Reflect A(0,3) in the same line. Enter decimal x,y.','1.6,2.2','t = −2/5, so A′ = (8/5,11/5).']],
['Line drawing',['dda','DDA from (1,1) to (9,5). How many increments?','8','max(8,4) = 8.'],['dda','For the same line, what is the y increment?','0.5','4/8 = 0.5.'],['bres','For dx = 8, dy = 4, what is Bresenham’s initial p?','0','2 × 4 − 8 = 0.']],
['Line clipping',['cohen','Code of (40,80) for [20,60] × [20,40] using TBRL?','1000','Only the top bit is set.'],['trap','From (40,80) toward (120,30), find x at y = 40.','104','40 + 80 × 0.8 = 104.'],['trap','How many points of the segment are inside the window?','0','Both remaining endpoints are to the right.']]]

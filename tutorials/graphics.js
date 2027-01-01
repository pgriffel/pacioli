
Pacioli.compute_index__geometry_geometry_Geom3 = function () {
return Pacioli._index('index__geometry_geometry_Geom3', 'Geom3', Pacioli.tagList([ "x","y","z" ]))
}

Pacioli._graphics_scene_with_scene_lights = function (lcl_lights, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl__, lcl_ambient_light, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_scene_lights = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return lcl_lights;}, 
lcl_record);
}

Pacioli._graphics_scene_add_spotlights = function (lcl_ls, lcl_scene) {
return Pacioli._graphics_scene_with_scene_lights(
Pacioli._base_list_append(
lcl_ls, 
Pacioli._graphics_scene_scene_lights(
lcl_scene)), 
lcl_scene);
}

Pacioli.compute__base_matrix__ = function () {
return Pacioli._coords(0,1,[]);
}

Pacioli._geometry_geometry_vector3d = function (lcl_a, lcl_b, lcl_c) {
return Pacioli._base_matrix_make_matrix(
Pacioli.tagList([Pacioli._base_base_tuple(
Pacioli._coords(0,3,[['x','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_'), 
lcl_a), 
Pacioli._base_base_tuple(
Pacioli._coords(1,3,[['y','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_'), 
lcl_b), 
Pacioli._base_base_tuple(
Pacioli._coords(2,3,[['z','index__geometry_geometry_Geom3']]), 
Pacioli.fetchValue('_base_matrix', '_'), 
lcl_c)]));
}

Pacioli._graphics_light_make_spotlight = function (lcl_position, lcl_targte, lcl_color, lcl_intensity) {
return Pacioli._base_base_tuple(
lcl_position, 
lcl_targte, 
lcl_color, 
lcl_intensity);
}

Pacioli._graphics_scene_empty_scene = function (lcl_description) {
return Pacioli._base_base_tuple(
lcl_description, 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_list_empty_list(
), 
Pacioli._base_base_tuple(
"white", 
Pacioli._const(1)), 
Pacioli._base_list_empty_list(
));
}
Pacioli.compute_sbase_candela = function () {
return {symbol: "cd"}
}
Pacioli.compute_sbase_radian = function () {
return {definition: Pacioli._dimnum(1, []), symbol: "rad"}

}
Pacioli.compute_sbase_metre = function () {
return {symbol: "m"}
}

Pacioli._graphics_color_make_color = function (lcl_color) {
return lcl_color;
}

Pacioli._graphics_mesh_with_mesh_material = function (lcl_material, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_vertices, lcl_faces, lcl_position, lcl_rotation, lcl_name, lcl_wireframe, lcl__) {  return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
lcl_position, 
lcl_rotation, 
lcl_name, 
lcl_wireframe, 
lcl_material);}, 
lcl_record);
}

Pacioli._graphics_mesh_with_mesh_position = function (lcl_position, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_vertices, lcl_faces, lcl__, lcl_rotation, lcl_name, lcl_wireframe, lcl_material) {  return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
lcl_position, 
lcl_rotation, 
lcl_name, 
lcl_wireframe, 
lcl_material);}, 
lcl_record);
}

Pacioli._graphics_mesh_move_mesh = function (lcl_mesh, lcl_vec) {
return Pacioli._graphics_mesh_with_mesh_position(
Pacioli._base_base_just(
lcl_vec), 
lcl_mesh);
}

Pacioli._graphics_mesh_named_mesh = function (lcl_vertices, lcl_faces, lcl_name) {
return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
Pacioli._base_base_nothing(
), 
Pacioli._base_base_tuple(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], []))), 
lcl_name, 
false, 
"none");
}

Pacioli._graphics_mesh_vertex = function (lcl_vec, lcl_color) {
return Pacioli._base_base_tuple(
lcl_vec, 
lcl_color);
}

Pacioli._graphics_mesh_face = function (lcl_i, lcl_j, lcl_k) {
return Pacioli._base_base_tuple(
lcl_i, 
lcl_j, 
lcl_k);
}

Pacioli._graphics_mesh_make_cube_mesh = function (lcl_name, lcl_size, lcl_color) {
return (function (lcl_vertex_points) {  return (function (lcl_faces) {  return (function (lcl_offset) {  return Pacioli._graphics_mesh_named_mesh(
(function (lcl__c_accu1) {  return Pacioli._base_list_loop_list(
lcl__c_accu1, 
function (lcl__c_accu0, lcl_v) {  return Pacioli._base_system__add_mut(
lcl__c_accu0, 
Pacioli._graphics_mesh_vertex(
Pacioli._base_matrix_scale(
lcl_size, 
Pacioli._base_matrix_minus(
lcl_v, 
lcl_offset)), 
lcl_color));}, 
lcl_vertex_points);})(
Pacioli._base_list_empty_list(
)), 
lcl_faces, 
lcl_name);})(
Pacioli._geometry_geometry_vector3d(
Pacioli._const(0.5), 
Pacioli._const(0.5), 
Pacioli._const(0.5)));})(
Pacioli.tagList([Pacioli._graphics_mesh_face(
Pacioli._const(0), 
Pacioli._const(2), 
Pacioli._const(1)), 
Pacioli._graphics_mesh_face(
Pacioli._const(0), 
Pacioli._const(3), 
Pacioli._const(2)), 
Pacioli._graphics_mesh_face(
Pacioli._const(4), 
Pacioli._const(5), 
Pacioli._const(6)), 
Pacioli._graphics_mesh_face(
Pacioli._const(4), 
Pacioli._const(6), 
Pacioli._const(7)), 
Pacioli._graphics_mesh_face(
Pacioli._const(0), 
Pacioli._const(5), 
Pacioli._const(4)), 
Pacioli._graphics_mesh_face(
Pacioli._const(0), 
Pacioli._const(1), 
Pacioli._const(5)), 
Pacioli._graphics_mesh_face(
Pacioli._const(1), 
Pacioli._const(6), 
Pacioli._const(5)), 
Pacioli._graphics_mesh_face(
Pacioli._const(1), 
Pacioli._const(2), 
Pacioli._const(6)), 
Pacioli._graphics_mesh_face(
Pacioli._const(2), 
Pacioli._const(7), 
Pacioli._const(6)), 
Pacioli._graphics_mesh_face(
Pacioli._const(2), 
Pacioli._const(3), 
Pacioli._const(7)), 
Pacioli._graphics_mesh_face(
Pacioli._const(3), 
Pacioli._const(4), 
Pacioli._const(7)), 
Pacioli._graphics_mesh_face(
Pacioli._const(3), 
Pacioli._const(0), 
Pacioli._const(4))]));})(
Pacioli.tagList([Pacioli._geometry_geometry_vector3d(
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._const(0)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(1), 
Pacioli._const(0), 
Pacioli._const(0)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(1), 
Pacioli._const(0), 
Pacioli._const(1)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(0), 
Pacioli._const(0), 
Pacioli._const(1)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(0), 
Pacioli._const(1), 
Pacioli._const(0)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(1), 
Pacioli._const(1), 
Pacioli._const(0)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(1), 
Pacioli._const(1), 
Pacioli._const(1)), 
Pacioli._geometry_geometry_vector3d(
Pacioli._const(0), 
Pacioli._const(1), 
Pacioli._const(1))]));
}

Pacioli._graphics_mesh_cube_mesh = function (lcl_size, lcl_color) {
return Pacioli._graphics_mesh_make_cube_mesh(
"", 
lcl_size, 
lcl_color);
}

Pacioli._graphics_scene_scene_meshes = function (lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl_meshes, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return lcl_meshes;}, 
lcl_record);
}

Pacioli._graphics_scene_with_scene_meshes = function (lcl_meshes, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_description, lcl_arrows, lcl__, lcl_paths, lcl_lights, lcl_ambient_light, lcl_labels) {  return Pacioli._base_base_tuple(
lcl_description, 
lcl_arrows, 
lcl_meshes, 
lcl_paths, 
lcl_lights, 
lcl_ambient_light, 
lcl_labels);}, 
lcl_record);
}

Pacioli._graphics_scene_add_meshes = function (lcl_ms, lcl_scene) {
return Pacioli._graphics_scene_with_scene_meshes(
Pacioli._base_list_append(
lcl_ms, 
Pacioli._graphics_scene_scene_meshes(
lcl_scene)), 
lcl_scene);
}

Pacioli._graphics_mesh_with_mesh_rotation = function (lcl_rotation, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_vertices, lcl_faces, lcl_position, lcl__, lcl_name, lcl_wireframe, lcl_material) {  return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
lcl_position, 
lcl_rotation, 
lcl_name, 
lcl_wireframe, 
lcl_material);}, 
lcl_record);
}

Pacioli._graphics_mesh_rotate_mesh = function (lcl_mesh, lcl_x_angle, lcl_y_angle, lcl_z_angle) {
return Pacioli._graphics_mesh_with_mesh_rotation(
Pacioli._base_base_tuple(
lcl_x_angle, 
lcl_y_angle, 
lcl_z_angle), 
lcl_mesh);
}

Pacioli._graphics_mesh_with_mesh_name = function (lcl_name, lcl_record) {
return Pacioli._base_base_apply(
function (lcl_vertices, lcl_faces, lcl_position, lcl_rotation, lcl__, lcl_wireframe, lcl_material) {  return Pacioli._base_base_tuple(
lcl_vertices, 
lcl_faces, 
lcl_position, 
lcl_rotation, 
lcl_name, 
lcl_wireframe, 
lcl_material);}, 
lcl_record);
}

Pacioli._graphics_scene_make_animation = function (lcl_callback, lcl_scene) {
return Pacioli._base_base_tuple(
lcl_callback, 
lcl_scene);
}

Pacioli._graphics_scene_add_animation_callback = function (lcl_callback, lcl_scene) {
return Pacioli._graphics_scene_make_animation(
lcl_callback, 
lcl_scene);
}
Pacioli.compute_sbase_second = function () {
return {symbol: "s"}
}
Pacioli.compute_sbase_mole = function () {
return {symbol: "mol"}
}
Pacioli.compute_sbase_gram = function () {
return {symbol: "g"}
}
Pacioli.compute_sbase_ampere = function () {
return {symbol: "A"}
}

Pacioli.compute_index__geometry_geometry_Geom2 = function () {
return Pacioli._index('index__geometry_geometry_Geom2', 'Geom2', Pacioli.tagList([ "x","y" ]))
}
Pacioli.compute_sbase_percent = function () {
return {definition: Pacioli._dimnum(0.01, []), symbol: "%"}

}

Pacioli.compute_index__base_matrix_One = function () {
return Pacioli._index('index__base_matrix_One', 'One', Pacioli.tagList([ "_" ]))
}
Pacioli.compute_sbase_hertz = function () {
return {symbol: "Hz"}
}
Pacioli.compute_sbase_kelvin = function () {
return {symbol: "K"}
}
Pacioli.compute_sbase_decimals = function () {
return {symbol: "decs"}
}

Pacioli.graphics_make_center_spot_light = function (lcl_angle, lcl_distance, lcl_color, lcl_intensity) {
return (function (lcl_direction) {  return (function (lcl_position) {  return Pacioli._graphics_light_make_spotlight(
lcl_position, 
Pacioli._base_matrix_scale(
Pacioli._const(0), 
lcl_position), 
lcl_color, 
lcl_intensity);})(
Pacioli._base_matrix_scale(
lcl_distance, 
lcl_direction));})(
Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_cos(
lcl_angle), 
Pacioli._base_matrix_sin(
lcl_angle), 
Pacioli._const(0.5)));
}

Pacioli.graphics_illuminated_scene = function (lcl_id) {
return (function (lcl_light) {  return Pacioli._graphics_scene_add_spotlights(
Pacioli.tagList([lcl_light]), 
Pacioli._graphics_scene_empty_scene(
lcl_id));})(
Pacioli.graphics_make_center_spot_light(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(20), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._graphics_color_make_color(
"white"), 
Pacioli._base_matrix_multiply(
Pacioli._const(5000), 
Pacioli._unitmat([['candela',1]], [], [], [], []))));
}

Pacioli.graphics_make_block2 = function (lcl_size, lcl_color, lcl_offset) {
return (() => {
let lcl_mesh;
lcl_mesh = Pacioli._graphics_mesh_cube_mesh(
lcl_size, 
lcl_color);
lcl_mesh = Pacioli._graphics_mesh_move_mesh(
lcl_mesh, 
Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
lcl_offset));
lcl_mesh = Pacioli._graphics_mesh_with_mesh_material(
"Phong", 
lcl_mesh);
return lcl_mesh;


})();
}

Pacioli.graphics_make_block1 = function (lcl_size, lcl_color, lcl_offset) {
return (() => {
let lcl_mesh;
lcl_mesh = Pacioli._graphics_mesh_cube_mesh(
lcl_size, 
lcl_color);
lcl_mesh = Pacioli._graphics_mesh_move_mesh(
lcl_mesh, 
Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
lcl_offset));
return lcl_mesh;


})();
}

Pacioli.compute_graphics_COLOR_BOTTOM = function () {
return Pacioli._graphics_color_make_color(
"blue");
}

Pacioli.compute_graphics_COLOR_MIDDLE = function () {
return Pacioli._graphics_color_make_color(
"green");
}

Pacioli.compute_graphics_COLOR_TOP = function () {
return Pacioli._graphics_color_make_color(
"red");
}

Pacioli.graphics_blocks_scene3 = function (lcl_top, lcl_middle, lcl_bottom) {
return (function (lcl_bottom_block) {  return (function (lcl_middle_block) {  return (function (lcl_top_block) {  return (function (lcl_scene) {  return Pacioli._graphics_scene_add_meshes(
Pacioli.tagList([lcl_top_block, 
lcl_middle_block, 
lcl_bottom_block]), 
lcl_scene);})(
Pacioli.graphics_illuminated_scene(
"blocks"));})(
Pacioli.graphics_make_block2(
lcl_top, 
Pacioli.fetchValue('graphics', 'COLOR_TOP'), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_bottom, 
lcl_middle), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_top))));})(
Pacioli.graphics_make_block2(
lcl_middle, 
Pacioli.fetchValue('graphics', 'COLOR_MIDDLE'), 
Pacioli._base_matrix_sum(
lcl_bottom, 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_middle))));})(
Pacioli.graphics_make_block2(
lcl_bottom, 
Pacioli.fetchValue('graphics', 'COLOR_BOTTOM'), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_bottom)));
}

Pacioli.graphics_spin = function (lcl_mesh, lcl_angle) {
return Pacioli._graphics_mesh_rotate_mesh(
lcl_mesh, 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['radian',1]], [], [], [], [])), 
lcl_angle);
}

Pacioli.graphics_make_block3 = function (lcl_name, lcl_size, lcl_color, lcl_offset) {
return (() => {
let lcl_mesh;
lcl_mesh = Pacioli._graphics_mesh_cube_mesh(
lcl_size, 
lcl_color);
lcl_mesh = Pacioli._graphics_mesh_move_mesh(
lcl_mesh, 
Pacioli._geometry_geometry_vector3d(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
lcl_offset));
lcl_mesh = Pacioli._graphics_mesh_with_mesh_material(
"Phong", 
lcl_mesh);
lcl_mesh = Pacioli._graphics_mesh_with_mesh_name(
lcl_name, 
lcl_mesh);
return lcl_mesh;


})();
}

Pacioli.graphics_blocks_scene2 = function (lcl_top, lcl_middle, lcl_bottom) {
return (function (lcl_bottom_block) {  return (function (lcl_middle_block) {  return (function (lcl_top_block) {  return (function (lcl_scene) {  return Pacioli._graphics_scene_add_meshes(
Pacioli.tagList([lcl_top_block, 
lcl_middle_block, 
lcl_bottom_block]), 
lcl_scene);})(
Pacioli._graphics_scene_empty_scene(
"blocks"));})(
Pacioli.graphics_make_block1(
lcl_top, 
Pacioli.fetchValue('graphics', 'COLOR_TOP'), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_bottom, 
lcl_middle), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_top))));})(
Pacioli.graphics_make_block1(
lcl_middle, 
Pacioli.fetchValue('graphics', 'COLOR_MIDDLE'), 
Pacioli._base_matrix_sum(
lcl_bottom, 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_middle))));})(
Pacioli.graphics_make_block1(
lcl_bottom, 
Pacioli.fetchValue('graphics', 'COLOR_BOTTOM'), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_bottom)));
}

Pacioli.graphics_blocks_animation = function (lcl_top, lcl_middle, lcl_bottom) {
return (function (lcl_bottom_block) {  return (function (lcl_middle_block) {  return (function (lcl_top_block) {  return (function (lcl_velocity) {  return (function (lcl_animation_callback) {  return (function (lcl_initial_scene) {  return (function (lcl_animation) {  return lcl_animation;})(
Pacioli._graphics_scene_add_animation_callback(
lcl_animation_callback, 
lcl_initial_scene));})(
(lcl_animation_callback)(
Pacioli._base_matrix_multiply(
Pacioli._const(0), 
Pacioli._unitmat([['second',1]], [], [], [], [])), 
Pacioli.graphics_illuminated_scene(
"blocks")));})(
function (lcl_time, lcl_scene) {  return (function (lcl_bottom_spun) {  return (function (lcl_middle_spun) {  return (function (lcl_top_spun) {  return Pacioli._graphics_scene_with_scene_meshes(
Pacioli.tagList([lcl_bottom_spun, 
lcl_middle_spun, 
lcl_top_spun]), 
lcl_scene);})(
Pacioli.graphics_spin(
lcl_top_block, 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(4), 
lcl_time), 
lcl_velocity)));})(
Pacioli.graphics_spin(
lcl_middle_block, 
Pacioli._base_matrix_multiply(
Pacioli._base_matrix_multiply(
Pacioli._const(2), 
lcl_time), 
lcl_velocity)));})(
Pacioli.graphics_spin(
lcl_bottom_block, 
Pacioli._base_matrix_multiply(
lcl_time, 
lcl_velocity)));});})(
Pacioli._base_matrix_multiply(
Pacioli._const(1), 
Pacioli._unitmat([['radian',1],['second',-1]], [], [], [], [])));})(
Pacioli.graphics_make_block3(
"top", 
lcl_top, 
Pacioli.fetchValue('graphics', 'COLOR_TOP'), 
Pacioli._base_matrix_sum(
Pacioli._base_matrix_sum(
lcl_bottom, 
lcl_middle), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_top))));})(
Pacioli.graphics_make_block3(
"middle", 
lcl_middle, 
Pacioli.fetchValue('graphics', 'COLOR_MIDDLE'), 
Pacioli._base_matrix_sum(
lcl_bottom, 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_middle))));})(
Pacioli.graphics_make_block3(
"bottom", 
lcl_bottom, 
Pacioli.fetchValue('graphics', 'COLOR_BOTTOM'), 
Pacioli._base_matrix_multiply(
Pacioli._const(0.5), 
lcl_bottom)));
}

Pacioli.compute_graphics_blocks_scene1 = function () {
return (function (lcl_block) {  return Pacioli._graphics_scene_add_meshes(
Pacioli.tagList([lcl_block]), 
Pacioli._graphics_scene_empty_scene(
"blocks"));})(
Pacioli._graphics_mesh_cube_mesh(
Pacioli._base_matrix_multiply(
Pacioli._const(3), 
Pacioli._unitmat([['metre',1]], [], [], [], [])), 
Pacioli._graphics_color_make_color(
"blue")));
}

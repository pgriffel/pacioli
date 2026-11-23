/**
 * Copyright 2026 Paul Griffioen
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import * as THREE from "three";
import type { SIUnit } from "uom-ts";
import type { PacioliBoole } from "../values/boole";
import type { PacioliMatrix } from "../values/matrix";
import type { PacioliMaybe } from "../values/maybe";
import { getNumber } from "../raw-values/raw-matrix";
import type { PacioliString } from "../values/string";
import type { Rotation } from "./threejs";
import { moveObject, rotateObject, vector2THREE } from "./threejs";
import { VertexNormalsHelper } from "three/examples/jsm/helpers/VertexNormalsHelper.js";

/**
 * Are VertexNormalsHelper normals added to a mesh?
 */
const FLAG_EXPERIMENT_THREEJS_VERTEX_NORMAL_HELPER: boolean = false;

/**
 * Matches the Vertex type from the graphics Pacioli library
 */
type Vertex = { items: [PacioliMatrix, PacioliString] };

/**
 * Matches the Face type from the graphics Pacioli library
 */
type Face = { items: [PacioliMatrix, PacioliMatrix, PacioliMatrix] };

/**
 * Matches the Mesh type from the graphics Pacioli library
 */
export type PacioliMesh = {
  items: [
    { items: Vertex[] }, // vertices
    { items: Face[] }, // faces
    PacioliMaybe, // position
    Rotation, // rotation
    PacioliString, // name
    PacioliBoole, // wireframe
    PacioliString, // material
  ];
};

function meshVertices(mesh: PacioliMesh): [PacioliMatrix, PacioliString][] {
  return mesh.items[0].items.map((tup) => tup.items);
}

function meshFaces(
  mesh: PacioliMesh,
): [PacioliMatrix, PacioliMatrix, PacioliMatrix][] {
  return mesh.items[1].items.map((tup) => tup.items);
}

export function addMesh(
  body: THREE.Object3D,
  mesh: PacioliMesh,
  options: { unitX: SIUnit; unitY: SIUnit; unitZ: SIUnit; scale: number },
) {
  // Create a THREE mesh object from the Pacioli mesh and add it to the body
  const meshObject = createTHREEMesh(mesh, options);
  body.add(meshObject);

  if (FLAG_EXPERIMENT_THREEJS_VERTEX_NORMAL_HELPER) {
    const helper = new VertexNormalsHelper(meshObject, 1, 0xff0000);
    body.add(helper);
  }
}

export function updateMesh(
  body: THREE.Object3D,
  mesh: PacioliMesh,
  units: { unitX: SIUnit; unitY: SIUnit; unitZ: SIUnit; scale: number },
) {
  const [_vertices, _faces, position, rotations, name] = mesh.items;

  if (name.value !== "") {
    const object = body.getObjectByName(name.value);

    if (object) {
      if (position.value) {
        if (position.value.kind === "matrix") {
          moveObject(object, position.value, units);
        } else {
          throw new Error("Mesh position must be a matrix");
        }
      }
      rotateObject(object, rotations);
    } else {
      throw new Error(`Mesh with name ${name.value} not found`);
    }
  }
}

export function disposeMesh(
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.Material>,
) {
  mesh.material.dispose();
  mesh.geometry.dispose();
}

function createTHREEMesh(
  mesh: PacioliMesh,
  options: { unitX: SIUnit; unitY: SIUnit; unitZ: SIUnit; scale: number },
): THREE.Mesh<THREE.BufferGeometry, THREE.Material> {
  const [_vs, _fs, pos, rotations, name, hasWireframe, materialOption] =
    mesh.items;

  const material = materialOption.value.toLowerCase();

  const props = {
    // overdraw: !(wireframe || transparent),
    wireframe: hasWireframe.value,
    side: THREE.DoubleSide,
    transparent: false,
    // opacity: (transparent) ? 0.5 : 1.0,
    opacity: 1.0,
    vertexColors: true,
  };

  let mat;
  switch (material) {
    case "normal": {
      mat = new THREE.MeshNormalMaterial(props);

      break;
    }
    case "lambert": {
      mat = new THREE.MeshLambertMaterial(props);

      break;
    }
    case "phong": {
      mat = new THREE.MeshPhongMaterial(props);

      break;
    }
    default: {
      mat = new THREE.MeshBasicMaterial(props);
    }
  }

  // Create a mesh object with the material and add it to the body
  const meshObject = mesh2THREE(
    mesh,
    mat,
    options,
    hasWireframe.value,
  ) as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;

  if (name.value !== "") {
    meshObject.name = name.value;
  }

  // Place the mesh at the origin. This is default.
  meshObject.position.x = 0;
  meshObject.position.y = 0;
  meshObject.position.z = 0;

  // Place the mesh at the proper position if it is given
  if (pos.value) {
    if (pos.value.kind === "matrix") {
      moveObject(meshObject, pos.value, options);
    } else {
      throw new Error("Mesh position must be a matrix");
    }
  }

  rotateObject(meshObject, rotations);

  // Return the mesh object to the caller as reference
  return meshObject;
}

function mesh2THREE(
  mesh: PacioliMesh,
  material: THREE.Material,
  options: { unitX: SIUnit; unitY: SIUnit; unitZ: SIUnit; scale: number },
  wireframe: boolean,
) {
  const vertices = meshVertices(mesh);
  const faces = meshFaces(mesh);

  let geometry = new THREE.BufferGeometry();

  const indices = new Uint32Array(faces.length * 3); // indices for 4 faces
  const positions = new Float32Array(vertices.length * 3); // buffer arrray, position of 4 vertices

  // Compute our own normals instead of geometry.computeVertexNormals() below!?
  // Not used at the moment.
  const normals = [];

  for (const [i, vertex] of vertices.entries()) {
    const vec = vector2THREE(vertex[0], options);
    positions[i * 3 + 0] = vec.x;
    positions[i * 3 + 1] = vec.y;
    positions[i * 3 + 2] = vec.z;

    normals.push(vec.x, vec.y, vec.z);
  }

  for (const [i, face] of faces.entries()) {
    indices[i * 3 + 0] = getNumber(face[0].numbers, 0, 0);
    indices[i * 3 + 1] = getNumber(face[1].numbers, 0, 0);
    indices[i * 3 + 2] = getNumber(face[2].numbers, 0, 0);
    // indices[i * 6 + 3] = getNumber(face[0].numbers, 0, 0);
    // indices[i * 6 + 4] = getNumber(face[2].numbers, 0, 0);
    // indices[i * 6 + 5] = getNumber(face[3].numbers, 0, 0);
  }

  const colors = [];
  const color = new THREE.Color();

  for (const vertex of vertices) {
    color.set(vertex[1].value);

    // define the same color for each vertex of a triangle
    colors.push(color.r, color.g, color.b);
    colors.push(color.r, color.g, color.b);
    colors.push(color.r, color.g, color.b);
  }
  // TODO: fix material. UPDATE: Fixed with computeVertexNormals call. See further comments.

  // geometry.mergeVertices();
  // geometry.computeFaceNormals();
  // geometry.computeCentroids();
  // geometry.computeVertexNormals();

  // Not used. See comment above.
  //geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));

  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  geometry = geometry.toNonIndexed();
  geometry.computeVertexNormals();

  if (wireframe) {
    const geo = new THREE.EdgesGeometry(geometry); // or WireframeGeometry( geometry )

    const mat = new THREE.LineBasicMaterial({ color: 0x222222, linewidth: 2 });

    const wireframeSegment = new THREE.LineSegments(geo, mat);
    return wireframeSegment;
  } else {
    return new THREE.Mesh(geometry, material);
  }
}

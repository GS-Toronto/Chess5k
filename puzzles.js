// Sample puzzle database
// Each puzzle has:
// - id: unique identifier
// - fen: board position in FEN notation
// - toMove: 'w' for white, 'b' for black
// - solution: array of moves { from: 'e2', to: 'e4' }
// - theme: category/hint (optional)

const PUZZLES = [
    {
        id: 1,
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',
        toMove: 'w',
        solution: [
            { from: 'f3', to: 'g5' },
            { from: 'd7', to: 'd5' },
            { from: 'g5', to: 'f7' }
        ],
        theme: 'Fork - Win the exchange'
    },
    {
        id: 2,
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R',
        toMove: 'w',
        solution: [
            { from: 'f3', to: 'e5' },
            { from: 'c6', to: 'e5' },
            { from: 'd1', to: 'h5' }
        ],
        theme: 'Exposed King - Scholar\'s Mate threat'
    },
    {
        id: 3,
        fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3P1N2/PPP2PPP/RNBQKB1R',
        toMove: 'b',
        solution: [
            { from: 'f6', to: 'e4' },
            { from: 'd3', to: 'e4' },
            { from: 'd8', to: 'h4' }
        ],
        theme: 'Pin - Attack on f2'
    },
    {
        id: 4,
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R',
        toMove: 'w',
        solution: [
            { from: 'c4', to: 'f7' },
            { from: 'e8', to: 'f7' },
            { from: 'f3', to: 'g5' }
        ],
        theme: 'Sacrifice - Exposing the King'
    },
    {
        id: 5,
        fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R',
        toMove: 'b',
        solution: [
            { from: 'd7', to: 'd6' },
            { from: 'b5', to: 'c6' },
            { from: 'b7', to: 'c6' }
        ],
        theme: 'Defensive - Breaking the pin'
    },
    {
        id: 6,
        fen: 'rnbqkb1r/ppp2ppp/3p1n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',
        toMove: 'w',
        solution: [
            { from: 'f3', to: 'g5' },
            { from: 'd6', to: 'd5' },
            { from: 'c4', to: 'b5' }
        ],
        theme: 'Discovery - Opening lines'
    },
    {
        id: 7,
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R',
        toMove: 'b',
        solution: [
            { from: 'c5', to: 'f2' },
            { from: 'e1', to: 'f2' },
            { from: 'c6', to: 'd4' }
        ],
        theme: 'Fork - Knight fork on d4'
    },
    {
        id: 8,
        fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',
        toMove: 'w',
        solution: [
            { from: 'c4', to: 'f7' },
            { from: 'e8', to: 'f7' },
            { from: 'd1', to: 'h5' }
        ],
        theme: 'Classic - Fried Liver Attack'
    },
    {
        id: 9,
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R',
        toMove: 'w',
        solution: [
            { from: 'd2', to: 'd4' },
            { from: 'e5', to: 'd4' },
            { from: 'f3', to: 'd4' }
        ],
        theme: 'Center Control - Opening center'
    },
    {
        id: 10,
        fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R',
        toMove: 'b',
        solution: [
            { from: 'f6', to: 'e4' },
            { from: 'd1', to: 'd3' },
            { from: 'd7', to: 'd5' }
        ],
        theme: 'Counter-attack - Central break'
    }
];

// HOW TO ADD YOUR 5000 PUZZLES:
// ==============================
// 
// 1. Each puzzle needs these fields:
//    - id: unique number (1-5000)
//    - fen: board position (you can generate from chess tools)
//    - toMove: 'w' or 'b'
//    - solution: array of moves in format { from: 'square', to: 'square' }
//    - theme: optional description
//
// 2. FEN format: Standard chess notation for positions
//    Example: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'
//
// 3. Squares use algebraic notation: a1-h8
//    Files: a-h (left to right)
//    Ranks: 1-8 (bottom to top from white's perspective)
//
// 4. You can convert your puzzle database to this format using:
//    - PGN to FEN converters online
//    - Chess.js library
//    - Or manually from puzzle books
//
// 5. Replace this PUZZLES array with your full list of 5000 puzzles
